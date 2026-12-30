/** Shortcuts of plugin tools: optional Ctrl (⌘ on a Mac) and Shift with a letter, digit or function key. */
export interface Shortcut { ctrl: boolean; shift: boolean; key: string }

/** Clipboard, history and saving must keep working whatever a plugin registers. */
const reserved = new Set(["A", "C", "S", "V", "X", "Y", "Z"]);

export function parseShortcut(text: string): Shortcut | null {
  const parts = text.split("+").map((part) => part.trim().toUpperCase());
  const key = parts.pop() ?? "";
  if (!/^([A-Z0-9]|F([1-9]|1[0-2]))$/.test(key)) return null;
  if (parts.some((part) => part !== "CTRL" && part !== "SHIFT") || new Set(parts).size !== parts.length) return null;
  const ctrl = parts.includes("CTRL");
  if (ctrl && reserved.has(key)) return null;
  return { ctrl, shift: parts.includes("SHIFT"), key };
}
export const shortcutLabel = ({ ctrl, shift, key }: Shortcut) => [ctrl && "Ctrl", shift && "Shift", key].filter(Boolean).join("+");
export function matchesShortcut(shortcut: Shortcut, event: Pick<KeyboardEvent, "ctrlKey" | "metaKey" | "shiftKey" | "altKey" | "key" | "code">) {
  // Shift changes the character of digit keys, so those also match by position.
  const key = event.key.toUpperCase() === shortcut.key || event.code === `Digit${shortcut.key}`;
  return key && !event.altKey && (event.ctrlKey || event.metaKey) === shortcut.ctrl && event.shiftKey === shortcut.shift;
}
