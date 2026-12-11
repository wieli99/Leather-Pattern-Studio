//! Desktop projects folder: a user-chosen directory (for example a folder inside a synced
//! Obsidian vault) that LPS lists projects from and starts its file dialogs in.
//!
//! The webview never receives general filesystem access. It names projects by paths relative
//! to the folder, and every such path is validated and resolved here. Files opened or saved by
//! the editor also carry a [`Stamp`] so a save can detect that a sync service (or anything else)
//! changed or removed the file since LPS last read or wrote it.
use serde::Serialize;
use std::collections::hash_map::DefaultHasher;
use std::hash::{Hash, Hasher};
use std::path::{Component, Path, PathBuf};
use std::time::{SystemTime, UNIX_EPOCH};

pub const MAX_PROJECT_BYTES: u64 = 10_000_000;
const SETTINGS_FILE: &str = "projects-folder.json";
/// Subfolder levels below the projects folder that listing descends into.
const MAX_DEPTH: usize = 4;
const MAX_PROJECTS: usize = 2_000;
/// Bounds listing time in large vaults, counting every directory entry examined.
const MAX_VISITED: usize = 50_000;
const MAX_NAME_BYTES: usize = 200;
const WINDOWS_RESERVED: [&str; 22] = [
    "CON", "PRN", "AUX", "NUL", "COM1", "COM2", "COM3", "COM4", "COM5", "COM6", "COM7", "COM8",
    "COM9", "LPT1", "LPT2", "LPT3", "LPT4", "LPT5", "LPT6", "LPT7", "LPT8", "LPT9",
];

pub fn settings_path(config_dir: &Path) -> PathBuf {
    config_dir.join(SETTINGS_FILE)
}

/// Reads the saved folder. A missing, unreadable or malformed settings file means "no folder".
pub fn read_setting(file: &Path) -> Option<PathBuf> {
    let text = std::fs::read_to_string(file).ok()?;
    let value: serde_json::Value = serde_json::from_str(&text).ok()?;
    if value.get("version")?.as_u64()? != 1 {
        return None;
    }
    let path = PathBuf::from(value.get("path")?.as_str()?);
    path.is_absolute().then_some(path)
}

pub fn setting_contents(folder: &Path) -> Result<String, String> {
    let path = folder
        .to_str()
        .ok_or("The folder path contains characters LPS cannot store")?;
    Ok(serde_json::json!({ "version": 1, "path": path }).to_string())
}

#[derive(Serialize, Debug, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct FolderStatus {
    pub path: String,
    pub name: String,
    pub available: bool,
}

pub fn status(folder: &Path) -> FolderStatus {
    let path = folder.to_string_lossy().into_owned();
    FolderStatus {
        name: folder
            .file_name()
            .map(|name| name.to_string_lossy().into_owned())
            .unwrap_or_else(|| path.clone()),
        path,
        available: folder.is_dir(),
    }
}

/// Confirms LPS can create files in `folder` with a hidden probe that is removed immediately.
pub fn check_writable(folder: &Path) -> Result<(), String> {
    if !folder.is_dir() {
        return Err("The folder is unavailable".into());
    }
    tempfile::Builder::new()
        .prefix(".lps-probe-")
        .tempfile_in(folder)
        .map(drop)
        .map_err(|error| format!("LPS cannot write to this folder: {error}"))
}

pub fn is_project_name(name: &str) -> bool {
    let lower = name.to_ascii_lowercase();
    !name.starts_with('.') && (lower.ends_with(".leather") || lower.ends_with(".leather.json"))
}

#[derive(Serialize, Debug)]
#[serde(rename_all = "camelCase")]
pub struct ProjectEntry {
    /// Path relative to the projects folder, separated by `/`.
    pub path: String,
    pub name: String,
    /// Containing subfolder relative to the projects folder; empty at the top level.
    pub folder: String,
    /// Milliseconds since the Unix epoch.
    pub modified: Option<u64>,
    pub size: u64,
}

#[derive(Serialize, Debug)]
#[serde(rename_all = "camelCase")]
pub struct ProjectList {
    pub entries: Vec<ProjectEntry>,
    pub truncated: bool,
}

/// Lists projects below `root`, newest first. Hidden entries (such as `.obsidian` and `.trash`)
/// and symbolic links are skipped, so listing never leaves the folder.
pub fn list(root: &Path) -> Result<ProjectList, String> {
    list_within(root, MAX_PROJECTS, MAX_VISITED)
}

/// [`list`] with explicit bounds: at most `max_projects` projects, examining at most
/// `max_visited` directory entries. The list is truncated only when a bound stops it.
fn list_within(
    root: &Path,
    max_projects: usize,
    max_visited: usize,
) -> Result<ProjectList, String> {
    let unavailable = |_| "The projects folder is unavailable".to_string();
    let root = root.canonicalize().map_err(unavailable)?;
    std::fs::read_dir(&root).map_err(unavailable)?;
    let (mut entries, mut truncated, mut visited) = (Vec::new(), false, 0usize);
    let mut stack = vec![(root.clone(), 0usize)];
    'walk: while let Some((dir, depth)) = stack.pop() {
        let Ok(items) = std::fs::read_dir(&dir) else {
            continue;
        };
        for item in items.flatten() {
            visited += 1;
            if visited > max_visited {
                truncated = true;
                break 'walk;
            }
            let file_name = item.file_name();
            let Some(name) = file_name.to_str() else {
                continue;
            };
            if name.starts_with('.') {
                continue;
            }
            // `DirEntry::file_type` does not follow symbolic links.
            let Ok(kind) = item.file_type() else {
                continue;
            };
            if kind.is_dir() {
                if depth < MAX_DEPTH {
                    stack.push((item.path(), depth + 1));
                }
            } else if kind.is_file() && is_project_name(name) {
                if entries.len() >= max_projects {
                    truncated = true;
                    break 'walk;
                }
                let path = item.path();
                let Some(relative) = relative_text(&root, &path) else {
                    continue;
                };
                let metadata = item.metadata().ok();
                entries.push(ProjectEntry {
                    folder: relative
                        .rsplit_once('/')
                        .map(|(folder, _)| folder.to_string())
                        .unwrap_or_default(),
                    path: relative,
                    name: name.to_string(),
                    modified: metadata
                        .as_ref()
                        .and_then(|m| m.modified().ok())
                        .and_then(|time| time.duration_since(UNIX_EPOCH).ok())
                        .map(|age| age.as_millis() as u64),
                    size: metadata.map(|m| m.len()).unwrap_or_default(),
                });
            }
        }
    }
    entries.sort_by(|a, b| {
        b.modified
            .cmp(&a.modified)
            .then_with(|| a.path.cmp(&b.path))
    });
    Ok(ProjectList { entries, truncated })
}

fn relative_text(root: &Path, path: &Path) -> Option<String> {
    let parts: Option<Vec<&str>> = path
        .strip_prefix(root)
        .ok()?
        .components()
        .map(|part| match part {
            Component::Normal(part) => part.to_str(),
            _ => None,
        })
        .collect();
    Some(parts?.join("/"))
}

/// Whether `part` is one folder or file name that listing could report: a single plain path
/// component that is not hidden. Names that are valid on one platform only, such as `Belt: v2`
/// on Linux and macOS, are accepted wherever the platform treats them as a single name. Windows
/// file names cannot contain `:`, which there names an alternate data stream of another file.
fn listed_component(part: &str) -> bool {
    let mut components = Path::new(part).components();
    !part.starts_with('.')
        && !(cfg!(windows) && part.contains(':'))
        && matches!(components.next(), Some(Component::Normal(name)) if name == part)
        && components.next().is_none()
}

/// Resolves a listed project path inside `root`, refusing anything that escapes the folder.
pub fn resolve_project(root: &Path, relative: &str) -> Result<PathBuf, String> {
    let refused = || "That project is not in the projects folder".to_string();
    let parts: Vec<&str> = relative.split('/').collect();
    if parts.len() > MAX_DEPTH + 1
        || !parts.iter().all(|part| listed_component(part))
        || !parts.last().is_some_and(|name| is_project_name(name))
    {
        return Err(refused());
    }
    let root = root
        .canonicalize()
        .map_err(|_| "The projects folder is unavailable".to_string())?;
    let path = parts
        .iter()
        .fold(root.clone(), |path, part| path.join(part));
    let resolved = path
        .canonicalize()
        .map_err(|_| "That project is no longer in the projects folder".to_string())?;
    if !resolved.starts_with(&root) || !resolved.is_file() {
        return Err(refused());
    }
    Ok(resolved)
}

/// Turns an editor filename into a safe project filename for a new file.
pub fn project_file_name(name: &str) -> Result<String, String> {
    let name = name.trim();
    let lower = name.to_ascii_lowercase();
    let name = if is_project_name(name) {
        name.to_string()
    } else if lower.ends_with(".json") {
        format!("{}.leather", &name[..name.len() - 5])
    } else {
        format!("{name}.leather")
    };
    let stem = name.split('.').next().unwrap_or_default().trim();
    let invalid = |reason: &str| Err(format!("“{name}” cannot be used as a filename: {reason}"));
    // New names must be valid on every platform, so a synced project opens everywhere.
    if !listed_component(&name)
        || name.contains(['/', '\\', ':', '<', '>', '"', '|', '?', '*'])
        || name.chars().any(char::is_control)
    {
        return invalid("remove characters such as / \\ : * ? \" < > | and leading dots");
    }
    if stem.is_empty() {
        return invalid("enter a name");
    }
    if name.len() > MAX_NAME_BYTES {
        return invalid("the name is too long");
    }
    if WINDOWS_RESERVED.contains(&stem.to_ascii_uppercase().as_str()) {
        return invalid("the name is reserved on Windows");
    }
    Ok(name)
}

/// Returns `directory/name`, or `name 2`, `name 3`, … when that path is taken, so a copy kept
/// beside a changed file never replaces another file. `name` must come from
/// [`project_file_name`].
pub fn unused_path(directory: &Path, name: &str) -> Result<PathBuf, String> {
    let split = name.len()
        - if name.to_ascii_lowercase().ends_with(".leather.json") {
            ".leather.json".len()
        } else {
            ".leather".len()
        };
    let (stem, extension) = name.split_at(split);
    (1..=100)
        .map(|n| match n {
            1 => directory.join(name),
            n => directory.join(format!("{stem} {n}{extension}")),
        })
        .find(|path| path.symlink_metadata().is_err())
        .ok_or_else(|| format!("Too many copies of “{name}” already exist"))
}

/// What LPS last read from or wrote to a file.
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct Stamp {
    len: u64,
    modified: Option<SystemTime>,
    hash: u64,
    /// Modification time of a same-length version already found to differ, so periodic checks
    /// do not reread a large file that has not changed again.
    differs_at: Option<SystemTime>,
}

fn content_hash(bytes: &[u8]) -> u64 {
    let mut hasher = DefaultHasher::new();
    bytes.hash(&mut hasher);
    hasher.finish()
}

impl Stamp {
    /// Records `bytes` as the file's contents. `metadata` should be read *before* reading the
    /// file, so a change landing between the two shows up as a modification-time mismatch.
    pub fn new(metadata: Option<&std::fs::Metadata>, bytes: &[u8]) -> Self {
        Stamp {
            len: bytes.len() as u64,
            modified: metadata.and_then(|m| m.modified().ok()),
            hash: content_hash(bytes),
            differs_at: None,
        }
    }
}

#[derive(Serialize, Clone, Copy, Debug, PartialEq)]
#[serde(rename_all = "camelCase")]
pub enum DiskState {
    Unchanged,
    Changed,
    Missing,
}

/// Compares the file with what LPS last read or wrote. Identical contents with a new
/// modification time (a sync service rewriting the same bytes) count as unchanged and refresh
/// the stamp. Errors other than a missing file are reported by the following read or write.
pub fn disk_state(path: &Path, stamp: &mut Stamp) -> DiskState {
    let metadata = match std::fs::metadata(path) {
        Ok(metadata) if metadata.is_file() => metadata,
        Ok(_) => return DiskState::Missing,
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => return DiskState::Missing,
        Err(_) => return DiskState::Unchanged,
    };
    if metadata.len() != stamp.len {
        return DiskState::Changed;
    }
    let modified = metadata.modified().ok();
    if modified.is_some() && modified == stamp.modified {
        return DiskState::Unchanged;
    }
    if modified.is_some() && modified == stamp.differs_at {
        return DiskState::Changed;
    }
    match std::fs::read(path) {
        Ok(bytes) if content_hash(&bytes) == stamp.hash => {
            stamp.modified = modified;
            stamp.differs_at = None;
            DiskState::Unchanged
        }
        Ok(_) => {
            stamp.differs_at = modified;
            DiskState::Changed
        }
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => DiskState::Missing,
        Err(_) => DiskState::Unchanged,
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::fs;

    fn stamp_of(path: &Path) -> Stamp {
        let metadata = fs::metadata(path).unwrap();
        Stamp::new(Some(&metadata), &fs::read(path).unwrap())
    }

    #[test]
    fn settings_round_trip_and_reject_malformed_files() {
        let directory = tempfile::tempdir().unwrap();
        let file = settings_path(directory.path());
        assert_eq!(read_setting(&file), None);
        let folder = directory.path().join("Vault").join("Leather");
        fs::write(&file, setting_contents(&folder).unwrap()).unwrap();
        assert_eq!(read_setting(&file), Some(folder));
        for text in [
            "not json",
            "{}",
            r#"{"version":2,"path":"/x"}"#,
            r#"{"version":1,"path":"relative/folder"}"#,
            r#"{"version":1,"path":7}"#,
        ] {
            fs::write(&file, text).unwrap();
            assert_eq!(read_setting(&file), None, "{text}");
        }
    }

    #[test]
    fn status_reports_unavailable_folders() {
        let directory = tempfile::tempdir().unwrap();
        assert!(status(directory.path()).available);
        let missing = directory.path().join("Gone");
        let reported = status(&missing);
        assert!(!reported.available);
        assert_eq!(reported.name, "Gone");
    }

    #[test]
    fn writability_probe_leaves_no_files() {
        let directory = tempfile::tempdir().unwrap();
        check_writable(directory.path()).unwrap();
        assert_eq!(fs::read_dir(directory.path()).unwrap().count(), 0);
        assert!(check_writable(&directory.path().join("missing")).is_err());
    }

    #[test]
    fn listing_skips_hidden_entries_other_files_and_deep_folders() {
        let directory = tempfile::tempdir().unwrap();
        let root = directory.path();
        for folder in [
            ".obsidian",
            ".trash",
            "Wallets/Bifold",
            "a/b/c/d/e",
            "a/b/c/d2",
        ] {
            fs::create_dir_all(root.join(folder)).unwrap();
        }
        for file in [
            "Belt.leather",
            "Notes.md",
            "settings.json",
            "Legacy.leather.json",
            ".hidden.leather",
            ".obsidian/plugin.leather",
            ".trash/Old.leather",
            "Wallets/Bifold/Card.LEATHER",
            "a/b/c/d2/Deep.leather",
            "a/b/c/d/e/TooDeep.leather",
        ] {
            fs::write(root.join(file), "{}").unwrap();
        }
        let mut paths: Vec<_> = list(root)
            .unwrap()
            .entries
            .into_iter()
            .map(|entry| (entry.path, entry.folder))
            .collect();
        paths.sort();
        let expected = [
            ("Belt.leather", ""),
            ("Legacy.leather.json", ""),
            ("Wallets/Bifold/Card.LEATHER", "Wallets/Bifold"),
            ("a/b/c/d2/Deep.leather", "a/b/c/d2"),
        ]
        .map(|(path, folder)| (path.to_string(), folder.to_string()));
        assert_eq!(paths, expected);
        assert!(list(&root.join("missing")).is_err());
    }

    #[cfg(unix)]
    #[test]
    fn listing_and_resolution_do_not_follow_links_out_of_the_folder() {
        let outside = tempfile::tempdir().unwrap();
        fs::write(outside.path().join("Secret.leather"), "{}").unwrap();
        let directory = tempfile::tempdir().unwrap();
        let root = directory.path();
        std::os::unix::fs::symlink(outside.path(), root.join("Linked")).unwrap();
        std::os::unix::fs::symlink(
            outside.path().join("Secret.leather"),
            root.join("Escape.leather"),
        )
        .unwrap();
        assert!(list(root).unwrap().entries.is_empty());
        assert!(resolve_project(root, "Linked/Secret.leather").is_err());
        assert!(resolve_project(root, "Escape.leather").is_err());
    }

    #[test]
    fn listing_is_truncated_only_when_a_bound_stops_it() {
        let directory = tempfile::tempdir().unwrap();
        let root = directory.path();
        for name in ["A.leather", "B.leather", "notes.md", "photo.jpg"] {
            fs::write(root.join(name), "{}").unwrap();
        }
        let full = list_within(root, 2, 100).unwrap();
        assert_eq!((full.entries.len(), full.truncated), (2, false));
        assert!(!list_within(root, 2, 4).unwrap().truncated);
        assert!(list_within(root, 2, 3).unwrap().truncated);
        fs::write(root.join("C.leather"), "{}").unwrap();
        let limited = list_within(root, 2, 100).unwrap();
        assert_eq!((limited.entries.len(), limited.truncated), (2, true));
    }

    #[test]
    fn every_listed_project_resolves() {
        let directory = tempfile::tempdir().unwrap();
        let root = directory.path();
        fs::create_dir(root.join("Belts")).unwrap();
        let mut names = vec!["Belts/Card.leather", "Wallet #3 (old).leather.json"];
        if cfg!(unix) {
            names.extend([
                "Belt: v2.leather",
                "Belts/a\\b.leather",
                "Tab\tname.leather",
            ]);
        }
        for name in &names {
            fs::write(root.join(name), "{}").unwrap();
        }
        let listed = list(root).unwrap().entries;
        assert_eq!(listed.len(), names.len());
        for entry in listed {
            assert_eq!(
                resolve_project(root, &entry.path).unwrap(),
                root.join(&entry.path).canonicalize().unwrap(),
                "{}",
                entry.path
            );
        }
    }

    #[test]
    fn resolution_refuses_traversal_and_non_projects() {
        let outside = tempfile::tempdir().unwrap();
        fs::write(outside.path().join("Other.leather"), "{}").unwrap();
        let directory = tempfile::tempdir().unwrap();
        let root = directory.path().join("Projects");
        fs::create_dir_all(root.join("Wallets")).unwrap();
        fs::write(root.join("Wallets/Card.leather"), "{}").unwrap();
        fs::write(root.join("notes.md"), "").unwrap();
        fs::write(directory.path().join("Sibling.leather"), "{}").unwrap();
        assert_eq!(
            resolve_project(&root, "Wallets/Card.leather").unwrap(),
            root.join("Wallets/Card.leather").canonicalize().unwrap()
        );
        let absolute = outside.path().join("Other.leather");
        for refused in [
            "../Sibling.leather",
            "Wallets/../../Sibling.leather",
            "./Wallets/Card.leather",
            "Wallets//Card.leather",
            "Wallets\\Card.leather",
            "notes.md",
            "Wallets",
            "Missing.leather",
            "",
            absolute.to_str().unwrap(),
        ] {
            assert!(resolve_project(&root, refused).is_err(), "{refused}");
        }
    }

    #[cfg(windows)]
    #[test]
    fn resolution_refuses_alternate_data_streams_on_windows() {
        let directory = tempfile::tempdir().unwrap();
        let root = directory.path();
        // NTFS stores this as the stream " v2.leather" of a file named "Belt".
        fs::write(root.join("Belt: v2.leather"), "{}").unwrap();
        assert!(list(root).unwrap().entries.is_empty());
        assert!(!listed_component("Belt: v2.leather"));
        assert!(resolve_project(root, "Belt: v2.leather").is_err());
    }

    #[test]
    fn new_project_names_are_normalised_and_validated() {
        assert_eq!(
            project_file_name("Wallet.leather").unwrap(),
            "Wallet.leather"
        );
        assert_eq!(project_file_name(" Wallet ").unwrap(), "Wallet.leather");
        assert_eq!(
            project_file_name("Old.leather.json").unwrap(),
            "Old.leather.json"
        );
        assert_eq!(project_file_name("Old.json").unwrap(), "Old.leather");
        assert_eq!(
            project_file_name("Wallet (conflict 2026-12-05 14.03.07).leather").unwrap(),
            "Wallet (conflict 2026-12-05 14.03.07).leather"
        );
        for refused in [
            "../Wallet",
            "a/b.leather",
            "a\\b",
            ".hidden",
            "C:Wallet",
            "Belt: v2",
            "Tab\tname",
            "Wal*let",
            "CON",
            "nul.leather",
            ".leather",
            "",
            &"x".repeat(250),
        ] {
            assert!(project_file_name(refused).is_err(), "{refused}");
        }
    }

    #[test]
    fn copies_get_a_free_name_beside_existing_files() {
        let directory = tempfile::tempdir().unwrap();
        let root = directory.path();
        assert_eq!(
            unused_path(root, "Wallet.leather").unwrap(),
            root.join("Wallet.leather")
        );
        fs::write(root.join("Wallet.leather"), "first").unwrap();
        fs::create_dir(root.join("Wallet 2.leather")).unwrap();
        assert_eq!(
            unused_path(root, "Wallet.leather").unwrap(),
            root.join("Wallet 3.leather")
        );
        fs::write(root.join("Old.leather.json"), "first").unwrap();
        assert_eq!(
            unused_path(root, "Old.leather.json").unwrap(),
            root.join("Old 2.leather.json")
        );
    }

    #[test]
    fn stamps_detect_changes_removal_and_identical_rewrites() {
        let directory = tempfile::tempdir().unwrap();
        let path = directory.path().join("Wallet.leather");
        fs::write(&path, "original").unwrap();
        let mut stamp = stamp_of(&path);
        assert_eq!(disk_state(&path, &mut stamp), DiskState::Unchanged);

        // Same length, different content and modification time.
        let later = SystemTime::now() + std::time::Duration::from_secs(5);
        fs::write(&path, "replaced").unwrap();
        fs::File::options()
            .write(true)
            .open(&path)
            .unwrap()
            .set_modified(later)
            .unwrap();
        assert_eq!(disk_state(&path, &mut stamp), DiskState::Changed);
        assert_eq!(stamp.differs_at, Some(later));
        assert_eq!(disk_state(&path, &mut stamp), DiskState::Changed);

        // Identical bytes rewritten later: unchanged, and the stamp adopts the new time.
        fs::write(&path, "original").unwrap();
        let later = later + std::time::Duration::from_secs(5);
        fs::File::options()
            .write(true)
            .open(&path)
            .unwrap()
            .set_modified(later)
            .unwrap();
        assert_eq!(disk_state(&path, &mut stamp), DiskState::Unchanged);
        assert_eq!(stamp.modified, Some(later));

        fs::write(&path, "longer content").unwrap();
        assert_eq!(disk_state(&path, &mut stamp), DiskState::Changed);

        fs::remove_file(&path).unwrap();
        assert_eq!(disk_state(&path, &mut stamp), DiskState::Missing);
        fs::create_dir(&path).unwrap();
        assert_eq!(disk_state(&path, &mut stamp), DiskState::Missing);
    }
}
