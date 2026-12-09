#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
mod open_requests;
mod projects_folder;
mod quit_state;
use open_requests::OpenRequests;
use projects_folder::{DiskState, FolderStatus, ProjectList, Stamp, MAX_PROJECT_BYTES};
use quit_state::QuitState;
use serde::Serialize;
use std::path::{Path, PathBuf};
use std::sync::Mutex;
use tauri::{Emitter, Manager, State};
#[derive(Default)]
struct PendingFiles(Mutex<OpenRequests>);

/// A file the editor opened or saved, addressed from the webview by its 1-based token.
struct Selected {
    path: PathBuf,
    stamp: Option<Stamp>,
}

#[derive(Default)]
struct SelectedFile(Mutex<Vec<Selected>>);

impl SelectedFile {
    fn get(&self, token: Option<usize>) -> Option<(PathBuf, Option<Stamp>)> {
        let id = token?.checked_sub(1)?;
        let files = self.0.lock().ok()?;
        files.get(id).map(|file| (file.path.clone(), file.stamp))
    }
    fn push(&self, path: PathBuf, stamp: Stamp) -> Result<usize, String> {
        let mut files = self.0.lock().map_err(|e| e.to_string())?;
        files.push(Selected {
            path,
            stamp: Some(stamp),
        });
        Ok(files.len())
    }
    /// Stores a stamp refreshed by a disk check, unless the entry changed while the check ran
    /// without the lock.
    fn update_stamp(&self, token: usize, before: Stamp, after: Stamp) {
        let Ok(mut files) = self.0.lock() else {
            return;
        };
        if let Some(file) = token.checked_sub(1).and_then(|id| files.get_mut(id)) {
            if file.stamp == Some(before) {
                file.stamp = Some(after);
            }
        }
    }
}

/// Runs file work on a blocking thread, so a slow network share or an on-demand cloud file
/// cannot stall the async runtime that serves the other commands.
async fn blocking<T: Send + 'static>(
    work: impl FnOnce() -> T + Send + 'static,
) -> Result<T, String> {
    tauri::async_runtime::spawn_blocking(work)
        .await
        .map_err(|e| e.to_string())
}

/// Folders that exports were saved to, addressed from the webview by 1-based tokens, so a
/// project's next export starts where the last one went. They last only for the session and are
/// never written to the project file.
#[derive(Default)]
struct ExportFolders(Mutex<Vec<PathBuf>>);

impl ExportFolders {
    fn get(&self, token: Option<usize>) -> Option<PathBuf> {
        let id = token?.checked_sub(1)?;
        self.0.lock().ok()?.get(id).cloned()
    }
    /// Returns the token for `folder`, reusing an existing one.
    fn remember(&self, folder: PathBuf) -> Result<usize, String> {
        let mut folders = self.0.lock().map_err(|e| e.to_string())?;
        if let Some(id) = folders.iter().position(|known| *known == folder) {
            return Ok(id + 1);
        }
        folders.push(folder);
        Ok(folders.len())
    }
}

/// The chosen projects folder, loaded from the settings file at startup.
#[derive(Default)]
struct ProjectsFolder(Mutex<Option<PathBuf>>);

impl ProjectsFolder {
    fn path(&self) -> Option<PathBuf> {
        self.0.lock().ok()?.clone()
    }
    /// The folder, when it currently exists, for dialogs to start in.
    async fn available(&self) -> Option<PathBuf> {
        let path = self.path()?;
        blocking(move || path.is_dir().then_some(path))
            .await
            .ok()
            .flatten()
    }
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
enum Conflict {
    /// The file changed on disk since LPS last read or wrote it.
    Changed,
    /// The file was moved or deleted since LPS last read or wrote it.
    Missing,
}

#[derive(Serialize)]
#[serde(tag = "outcome", rename_all = "camelCase")]
enum SaveReply {
    Saved { name: String, token: usize },
    Conflict { reason: Conflict, name: String },
}

fn file_name(path: &Path) -> Result<String, String> {
    Ok(path
        .file_name()
        .ok_or("Invalid filename")?
        .to_string_lossy()
        .into_owned())
}

/// Reads a project and records what was read for later change detection.
fn read_project(path: &Path) -> Result<(String, Stamp), String> {
    let metadata = std::fs::metadata(path).map_err(|e| e.to_string())?;
    if metadata.len() > MAX_PROJECT_BYTES {
        return Err("Project exceeds 10 MB".into());
    }
    let text = std::fs::read_to_string(path).map_err(|e| e.to_string())?;
    let stamp = Stamp::new(Some(&metadata), text.as_bytes());
    Ok((text, stamp))
}

/// Writes a project and records what was written for later change detection.
fn write_project(path: PathBuf, text: &str) -> Result<(PathBuf, Stamp), String> {
    write_file(&path, text.as_bytes())?;
    let stamp = Stamp::new(std::fs::metadata(&path).ok().as_ref(), text.as_bytes());
    Ok((path, stamp))
}

async fn open_selected(
    selected: &SelectedFile,
    path: PathBuf,
) -> Result<(String, String, usize), String> {
    let (text, stamp, path) =
        blocking(move || read_project(&path).map(|(text, stamp)| (text, stamp, path))).await??;
    let name = file_name(&path)?;
    let token = selected.push(path, stamp)?;
    Ok((text, name, token))
}

fn write_file(path: &std::path::Path, bytes: &[u8]) -> Result<(), String> {
    #[cfg(target_os = "linux")]
    {
        use gio::prelude::*;
        gio::File::for_path(path)
            .replace_contents(
                bytes,
                None,
                false,
                gio::FileCreateFlags::NONE,
                gio::Cancellable::NONE,
            )
            .map_err(|e| e.to_string())?;
    }
    #[cfg(not(target_os = "linux"))]
    {
        use std::io::Write;
        let mut file =
            tempfile::NamedTempFile::new_in(path.parent().ok_or("Missing destination directory")?)
                .map_err(|e| e.to_string())?;
        file.write_all(bytes).map_err(|e| e.to_string())?;
        file.as_file().sync_all().map_err(|e| e.to_string())?;
        file.persist(path).map_err(|e| e.to_string())?;
    }
    Ok(())
}
#[tauri::command]
async fn open_project(
    app: tauri::AppHandle,
    selected: State<'_, SelectedFile>,
    request_id: Option<u32>,
) -> Result<Option<(String, String, usize)>, String> {
    use tauri_plugin_dialog::DialogExt;
    let queued = match request_id {
        Some(id) => Some(
            app.state::<PendingFiles>()
                .0
                .lock()
                .map_err(|e| e.to_string())?
                .path(id)
                .ok_or("File-open request is no longer available")?,
        ),
        None => None,
    };
    let path = if let Some(path) = queued {
        path
    } else {
        let mut dialog = app
            .dialog()
            .file()
            .add_filter("Leather project", &["leather", "json"]);
        if let Some(folder) = app.state::<ProjectsFolder>().available().await {
            dialog = dialog.set_directory(folder);
        }
        let Some(file) = dialog.blocking_pick_file() else {
            return Ok(None);
        };
        file.into_path().map_err(|e| e.to_string())?
    };
    open_selected(&selected, path).await.map(Some)
}

/// Opens a project listed in the projects folder by its folder-relative path.
#[tauri::command]
async fn open_folder_project(
    folder: State<'_, ProjectsFolder>,
    selected: State<'_, SelectedFile>,
    path: String,
) -> Result<(String, String, usize), String> {
    let root = folder.path().ok_or("Choose a projects folder first")?;
    let path = blocking(move || projects_folder::resolve_project(&root, &path)).await??;
    open_selected(&selected, path).await
}

/// Reads the file behind `token` again, discarding the editor's copy.
#[tauri::command]
async fn reload_project(
    selected: State<'_, SelectedFile>,
    token: usize,
) -> Result<(String, String, usize), String> {
    let (path, _) = selected
        .get(Some(token))
        .ok_or("The project file is no longer available")?;
    open_selected(&selected, path).await
}

/// Reports whether the file behind `token` changed on disk since LPS last read or wrote it.
/// The check runs without holding the file list's lock, since it may read the whole file.
#[tauri::command]
async fn project_disk_state(
    selected: State<'_, SelectedFile>,
    token: usize,
) -> Result<Option<DiskState>, String> {
    let Some((path, Some(before))) = selected.get(Some(token)) else {
        return Ok(None);
    };
    let (state, after) = blocking(move || {
        let mut stamp = before;
        (projects_folder::disk_state(&path, &mut stamp), stamp)
    })
    .await?;
    selected.update_stamp(token, before, after);
    Ok(Some(state))
}

/// Where a save or export dialog starts: the folder of the file behind `location` when it still
/// exists, otherwise the projects folder.
async fn dialog_directory(app: &tauri::AppHandle, location: Option<usize>) -> Option<PathBuf> {
    let file = app
        .state::<SelectedFile>()
        .get(location)
        .map(|(path, _)| path);
    let folder = app.state::<ProjectsFolder>().path();
    blocking(move || {
        file.and_then(|path| path.parent().map(Path::to_path_buf))
            .filter(|directory| directory.is_dir())
            .or(folder.filter(|folder| folder.is_dir()))
    })
    .await
    .ok()
    .flatten()
}

/// Saves the project.
///
/// - With a `token` and without `choose`, overwrites that file unless it changed or vanished on
///   disk since LPS last read or wrote it; `overwrite` skips that check.
/// - Otherwise a save dialog picks the destination, starting in the folder of the file behind
///   `location` (the project's last file, kept after a rename) or in the projects folder.
#[tauri::command]
async fn save_project(
    app: tauri::AppHandle,
    selected: State<'_, SelectedFile>,
    text: String,
    name: String,
    token: Option<usize>,
    location: Option<usize>,
    overwrite: Option<bool>,
    choose: Option<bool>,
) -> Result<Option<SaveReply>, String> {
    use tauri_plugin_dialog::DialogExt;
    if text.len() as u64 > MAX_PROJECT_BYTES {
        return Err("Project exceeds 10 MB".into());
    }
    let bound = match choose.unwrap_or(false) {
        false => selected.get(token),
        true => None,
    };
    let (path, stamp) = match bound {
        Some((path, stamp)) => {
            let check = !overwrite.unwrap_or(false);
            let written = blocking(move || {
                if let (true, Some(mut stamp)) = (check, stamp) {
                    let reason = match projects_folder::disk_state(&path, &mut stamp) {
                        DiskState::Unchanged => None,
                        DiskState::Changed => Some(Conflict::Changed),
                        DiskState::Missing => Some(Conflict::Missing),
                    };
                    if let Some(reason) = reason {
                        let name = file_name(&path)?;
                        return Ok(Err(SaveReply::Conflict { reason, name }));
                    }
                }
                write_project(path, &text).map(Ok)
            })
            .await??;
            match written {
                Ok(written) => written,
                Err(conflict) => return Ok(Some(conflict)),
            }
        }
        None => {
            let mut dialog = app
                .dialog()
                .file()
                .set_file_name(&name)
                .add_filter("Leather project", &["leather"]);
            if let Some(directory) = dialog_directory(&app, location.or(token)).await {
                dialog = dialog.set_directory(directory);
            }
            let Some(file) = dialog.blocking_save_file() else {
                return Ok(None);
            };
            let path = file.into_path().map_err(|e| e.to_string())?;
            blocking(move || write_project(path, &text)).await??
        }
    };
    let name = file_name(&path)?;
    let token = selected.push(path, stamp)?;
    Ok(Some(SaveReply::Saved { name, token }))
}

/// Saves a new file named `name` beside the file behind `token`, for keeping both versions
/// after a conflict. A number is added to the name when another file already has it.
#[tauri::command]
async fn save_project_copy(
    selected: State<'_, SelectedFile>,
    text: String,
    name: String,
    token: usize,
) -> Result<SaveReply, String> {
    if text.len() as u64 > MAX_PROJECT_BYTES {
        return Err("Project exceeds 10 MB".into());
    }
    let (original, _) = selected
        .get(Some(token))
        .ok_or("The project file is no longer available")?;
    let name = projects_folder::project_file_name(&name)?;
    let (path, stamp) = blocking(move || {
        let directory = original.parent().ok_or("Missing destination directory")?;
        write_project(projects_folder::unused_path(directory, &name)?, &text)
    })
    .await??;
    let name = file_name(&path)?;
    let token = selected.push(path, stamp)?;
    Ok(SaveReply::Saved { name, token })
}

#[tauri::command]
async fn projects_folder(
    folder: State<'_, ProjectsFolder>,
) -> Result<Option<FolderStatus>, String> {
    let Some(path) = folder.path() else {
        return Ok(None);
    };
    blocking(move || Some(projects_folder::status(&path))).await
}

/// Lets the user pick the projects folder and stores it in the application settings.
#[tauri::command]
async fn choose_projects_folder(app: tauri::AppHandle) -> Result<Option<FolderStatus>, String> {
    use tauri_plugin_dialog::DialogExt;
    let state = app.state::<ProjectsFolder>();
    let mut dialog = app.dialog().file().set_title("Choose projects folder");
    if let Some(folder) = state.available().await {
        dialog = dialog.set_directory(folder);
    }
    let Some(folder) = dialog.blocking_pick_folder() else {
        return Ok(None);
    };
    let folder = folder.into_path().map_err(|e| e.to_string())?;
    let config = app.path().app_config_dir().map_err(|e| e.to_string())?;
    let (folder, status) = blocking(move || {
        projects_folder::check_writable(&folder)?;
        std::fs::create_dir_all(&config).map_err(|e| e.to_string())?;
        write_file(
            &projects_folder::settings_path(&config),
            projects_folder::setting_contents(&folder)?.as_bytes(),
        )?;
        let status = projects_folder::status(&folder);
        Ok::<_, String>((folder, status))
    })
    .await??;
    *state.0.lock().map_err(|e| e.to_string())? = Some(folder);
    Ok(Some(status))
}

/// Forgets the projects folder. Files in it are not touched.
#[tauri::command]
async fn clear_projects_folder(app: tauri::AppHandle) -> Result<(), String> {
    let config = app.path().app_config_dir().map_err(|e| e.to_string())?;
    blocking(
        move || match std::fs::remove_file(projects_folder::settings_path(&config)) {
            Err(error) if error.kind() != std::io::ErrorKind::NotFound => Err(error.to_string()),
            _ => Ok(()),
        },
    )
    .await??;
    *app.state::<ProjectsFolder>()
        .0
        .lock()
        .map_err(|e| e.to_string())? = None;
    Ok(())
}

#[tauri::command]
async fn list_projects(folder: State<'_, ProjectsFolder>) -> Result<ProjectList, String> {
    let root = folder.path().ok_or("Choose a projects folder first")?;
    blocking(move || projects_folder::list(&root)).await?
}

/// Saves an export through a save dialog and returns a token for the folder it went to, or
/// `None` when cancelled. The dialog starts in the folder behind `exported` (where the project was
/// last exported), else as a project save would for `location`.
#[tauri::command]
async fn save_artifact(
    app: tauri::AppHandle,
    exports: State<'_, ExportFolders>,
    name: String,
    bytes: Vec<u8>,
    exported: Option<usize>,
    location: Option<usize>,
) -> Result<Option<usize>, String> {
    use tauri_plugin_dialog::DialogExt;
    let previous = exports.get(exported);
    let directory = match blocking(move || previous.filter(|folder| folder.is_dir())).await? {
        Some(folder) => Some(folder),
        None => dialog_directory(&app, location).await,
    };
    let mut dialog = app.dialog().file().set_file_name(&name);
    if let Some(directory) = directory {
        dialog = dialog.set_directory(directory);
    }
    let Some(file) = dialog.blocking_save_file() else {
        return Ok(None);
    };
    let path = file.into_path().map_err(|e| e.to_string())?;
    let folder = path
        .parent()
        .ok_or("Missing destination directory")?
        .to_path_buf();
    blocking(move || write_file(&path, &bytes)).await??;
    exports.remember(folder).map(Some)
}
#[tauri::command]
async fn release_list() -> Result<serde_json::Value, String> {
    reqwest::Client::builder()
        .timeout(std::time::Duration::from_secs(15))
        .build()
        .map_err(|e| e.to_string())?
        .get("https://api.github.com/repos/wieli99/Leather-Pattern-Studio/releases?per_page=100")
        .header("User-Agent", "Leather-Pattern-Studio")
        .send()
        .await
        .map_err(|e| e.to_string())?
        .error_for_status()
        .map_err(|e| e.to_string())?
        .json()
        .await
        .map_err(|e| e.to_string())
}
#[tauri::command]
async fn open_help(app: tauri::AppHandle, destination: Option<String>) -> Result<(), String> {
    let destination = destination.unwrap_or_default();
    if !destination
        .chars()
        .all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '/')
    {
        return Err("Invalid manual destination".into());
    }
    if let Some(window) = app.get_webview_window("manual") {
        if !destination.is_empty() {
            window
                .eval(&format!("location.hash = '#{}'", destination))
                .map_err(|e| e.to_string())?;
        }
        window.set_focus().map_err(|e| e.to_string())?;
    } else {
        tauri::WebviewWindowBuilder::new(
            &app,
            "manual",
            tauri::WebviewUrl::App(format!("manual/index.html#{}", destination).into()),
        )
        .title("Leather Pattern Studio — Help")
        .build()
        .map_err(|e| e.to_string())?;
    }
    Ok(())
}
#[tauri::command]
fn pending_files(app: tauri::AppHandle) -> Option<u32> {
    let pending = app.state::<PendingFiles>();
    let mut requests = pending.0.lock().unwrap();
    if requests.rejected_batch {
        requests.rejected_batch = false;
        let _ = app.emit("desktop-error", "Open one project at a time.");
    }
    requests.first()
}
#[tauri::command]
async fn focus_editor(app: tauri::AppHandle) -> Result<(), String> {
    let window = match app.get_webview_window("main") {
        Some(window) => window,
        None => {
            let config = app
                .config()
                .app
                .windows
                .iter()
                .find(|window| window.label == "main")
                .ok_or("Editor configuration is unavailable")?;
            tauri::WebviewWindowBuilder::from_config(&app, config)
                .map_err(|e| e.to_string())?
                .build()
                .map_err(|e| e.to_string())?
        }
    };
    window.show().map_err(|e| e.to_string())?;
    window.unminimize().map_err(|e| e.to_string())?;
    window.set_focus().map_err(|e| e.to_string())
}
#[tauri::command]
fn desktop_ready(app: tauri::AppHandle) {
    #[cfg(target_os = "linux")]
    if std::env::var("LEATHER_FLATPAK_SMOKE_TEST").as_deref() == Ok("1") {
        println!("Leather Pattern Studio desktop ready");
        app.exit(0);
        return;
    }

    app.state::<QuitState>().arm();
}
#[tauri::command]
async fn close_editor(app: tauri::AppHandle, quit: bool) -> Result<(), String> {
    app.state::<QuitState>().approve();
    if quit {
        app.exit(0);
    } else if let Some(window) = app.get_webview_window("main") {
        if let Err(error) = window.destroy() {
            app.state::<QuitState>().arm();
            return Err(error.to_string());
        }
    }
    Ok(())
}
#[tauri::command]
async fn confirm_replace(app: tauri::AppHandle) -> bool {
    use tauri_plugin_dialog::{DialogExt, MessageDialogButtons};
    app.dialog()
        .message("You have unsaved changes. Continue without saving?")
        .title("Unsaved project")
        .buttons(MessageDialogButtons::OkCancel)
        .blocking_show()
}
#[tauri::command]
fn clear_pending(app: tauri::AppHandle, request_id: u32) {
    app.state::<PendingFiles>()
        .0
        .lock()
        .unwrap()
        .acknowledge(request_id);
}
#[tauri::command]
fn desktop_target() -> String {
    format!("{}-{}", std::env::consts::OS, std::env::consts::ARCH)
}
// Window construction must not block a native event handler on Windows.
fn focus_editor_in_background(app: tauri::AppHandle) {
    tauri::async_runtime::spawn(async move {
        if let Err(error) = focus_editor(app.clone()).await {
            let _ = app.emit("desktop-error", error);
        }
    });
}
fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_single_instance::init(|app, args, cwd| {
            let paths: Vec<_> = args
                .into_iter()
                .skip(1)
                .filter(|s| !s.starts_with('-'))
                .map(|s| {
                    let p = std::path::PathBuf::from(s);
                    if p.is_absolute() {
                        p
                    } else {
                        std::path::PathBuf::from(&cwd).join(p)
                    }
                })
                .collect();
            if !paths.is_empty() {
                app.state::<PendingFiles>().0.lock().unwrap().enqueue(paths);
                let _ = app.emit("project-open", ());
            }
            focus_editor_in_background(app.clone());
        }))
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .manage(PendingFiles(Mutex::new({
            let mut requests = OpenRequests::default();
            requests.enqueue(
                std::env::args_os()
                    .skip(1)
                    .filter(|s| !s.to_string_lossy().starts_with('-'))
                    .map(std::path::PathBuf::from)
                    .collect(),
            );
            requests
        })))
        .manage(SelectedFile::default())
        .manage(ExportFolders::default())
        .manage(QuitState::default())
        .setup(|app| {
            let folder = app.path().app_config_dir().ok().and_then(|config| {
                projects_folder::read_setting(&projects_folder::settings_path(&config))
            });
            app.manage(ProjectsFolder(Mutex::new(folder)));
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            open_project,
            open_folder_project,
            reload_project,
            project_disk_state,
            save_project,
            save_project_copy,
            projects_folder,
            choose_projects_folder,
            clear_projects_folder,
            list_projects,
            save_artifact,
            release_list,
            open_help,
            focus_editor,
            desktop_ready,
            close_editor,
            pending_files,
            confirm_replace,
            clear_pending,
            desktop_target
        ])
        .build(tauri::generate_context!())
        .expect("failed to build desktop application")
        .run(|app, _event| {
            if let tauri::RunEvent::WindowEvent {
                ref label,
                event: tauri::WindowEvent::Destroyed,
                ..
            } = _event
            {
                if label == "main" {
                    app.state::<QuitState>().reset();
                }
            }
            if let tauri::RunEvent::ExitRequested { ref api, .. } = _event {
                if app
                    .state::<QuitState>()
                    .should_confirm(app.get_webview_window("main").is_some())
                {
                    api.prevent_exit();
                    let _ = app.emit("app-quit-requested", ());
                }
            }
            #[cfg(target_os = "macos")]
            if let tauri::RunEvent::Opened { ref urls } = _event {
                let paths: Vec<_> = urls.iter().filter_map(|u| u.to_file_path().ok()).collect();
                if !paths.is_empty() {
                    app.state::<PendingFiles>().0.lock().unwrap().enqueue(paths);
                    let _ = app.emit("project-open", ());
                    focus_editor_in_background(app.clone());
                }
            }
            #[cfg(target_os = "macos")]
            if let tauri::RunEvent::Reopen { .. } = _event {
                focus_editor_in_background(app.clone());
            }
            let _ = app;
        });
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn replacement_writes_complete_contents() {
        let directory = tempfile::tempdir().unwrap();
        let path = directory.path().join("wallet.leather");
        write_file(&path, b"old document").unwrap();
        write_file(&path, b"new").unwrap();
        assert_eq!(std::fs::read(path).unwrap(), b"new");
    }
    #[test]
    fn disk_checks_store_refreshed_stamps_only_for_unchanged_entries() {
        let directory = tempfile::tempdir().unwrap();
        let path = directory.path().join("wallet.leather");
        let (path, first) = write_project(path, "first").unwrap();
        let (_, second) = write_project(path.clone(), "second").unwrap();
        let selected = SelectedFile::default();
        let token = selected.push(path.clone(), first).unwrap();
        selected.update_stamp(token, second, second);
        assert_eq!(selected.get(Some(token)).unwrap().1, Some(first));
        selected.update_stamp(token, first, second);
        assert_eq!(selected.get(Some(token)).unwrap().1, Some(second));
        selected.update_stamp(token + 1, second, first);
        selected.update_stamp(0, second, first);
        assert_eq!(selected.get(Some(token)).unwrap().1, Some(second));
    }
    #[test]
    fn export_folders_reuse_tokens_and_ignore_unknown_ones() {
        let exports = ExportFolders::default();
        let first = exports.remember(PathBuf::from("/exports/a")).unwrap();
        let second = exports.remember(PathBuf::from("/exports/b")).unwrap();
        assert_ne!(first, second);
        assert_eq!(
            exports.remember(PathBuf::from("/exports/a")).unwrap(),
            first
        );
        assert_eq!(exports.get(Some(second)), Some(PathBuf::from("/exports/b")));
        assert_eq!(exports.get(Some(0)), None);
        assert_eq!(exports.get(Some(3)), None);
        assert_eq!(exports.get(None), None);
    }
    #[test]
    fn invalid_destination_does_not_replace_existing_project() {
        let directory = tempfile::tempdir().unwrap();
        let path = directory.path().join("wallet.leather");
        write_file(&path, b"original").unwrap();
        assert!(write_file(&path.join("invalid"), b"replacement").is_err());
        assert_eq!(std::fs::read(path).unwrap(), b"original");
    }
}
