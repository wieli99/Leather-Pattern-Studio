import { beforeEach, expect, test, vi } from "vitest";
import { emptyDocument } from "../model/project";
const { invoke } = vi.hoisted(() => ({ invoke: vi.fn() }));
vi.mock("@tauri-apps/api/core", () => ({ isTauri: () => true, invoke }));
import { conflictCopyName, ProjectFiles } from "./persistence";
beforeEach(() => invoke.mockReset());
test("cancelled and invalid native opens preserve the previous binding", async () => {
  const files = new ProjectFiles(); files.handle = 3;
  invoke.mockResolvedValueOnce(null);
  expect(await files.open()).toBeUndefined(); expect(files.handle).toBe(3);
  invoke.mockResolvedValueOnce(['invalid', 'bad.leather', 4]);
  await expect(files.open()).rejects.toThrow(); expect(files.handle).toBe(3);
});
test("native open parses projects and save reuses only the selected token", async () => {
  const files = new ProjectFiles();
  invoke.mockResolvedValueOnce([JSON.stringify(emptyDocument()), 'wallet.leather', 7]);
  expect((await files.open())?.name).toBe('wallet.leather');
  invoke.mockResolvedValueOnce({ outcome: 'saved', name: 'wallet.leather', token: 8 });
  expect(await files.save(emptyDocument(), 'wallet.leather')).toEqual({ outcome: 'saved', name: 'wallet.leather' });
  expect(invoke).toHaveBeenLastCalledWith('save_project', expect.objectContaining({ token: 7, location: 7, overwrite: false, choose: false }));
  expect(files.handle).toBe(8);
  expect(files.location).toBe(8);
});
test("cancelled and failed native saves preserve the binding", async () => {
  const files = new ProjectFiles(); files.handle = 2;
  invoke.mockResolvedValueOnce(null);
  expect((await files.save(emptyDocument(), 'wallet.leather')).outcome).toBe('cancelled');
  invoke.mockRejectedValueOnce(Error('Permission denied'));
  await expect(files.save(emptyDocument(), 'wallet.leather')).rejects.toThrow('Permission denied');
  expect(files.handle).toBe(2);
});
test("OS open targets only its request id and manual Open uses the dialog", async () => {
  const files = new ProjectFiles();
  invoke.mockResolvedValueOnce([JSON.stringify(emptyDocument()), 'requested.leather', 9]);
  await files.open(17);
  expect(invoke).toHaveBeenLastCalledWith('open_project', { requestId: 17 });
  invoke.mockResolvedValueOnce(null);
  await files.open();
  expect(invoke).toHaveBeenLastCalledWith('open_project', { requestId: null });
});
test("save conflicts keep the binding and options reach the desktop save", async () => {
  const files = new ProjectFiles(); files.handle = 4;
  invoke.mockResolvedValueOnce({ outcome: 'conflict', reason: 'changed', name: 'wallet.leather' });
  expect(await files.save(emptyDocument(), 'wallet.leather')).toEqual({ outcome: 'conflict', reason: 'changed', name: 'wallet.leather' });
  expect(files.handle).toBe(4);
  invoke.mockResolvedValueOnce({ outcome: 'saved', name: 'other.leather', token: 5 });
  await files.save(emptyDocument(), 'wallet.leather', [], { overwrite: true, choose: true });
  expect(invoke).toHaveBeenLastCalledWith('save_project', expect.objectContaining({ token: 4, overwrite: true, choose: true }));
  expect(files.handle).toBe(5);
});
test("projects folder opens, reloads, disk checks and copies use the bound token", async () => {
  const files = new ProjectFiles();
  expect(await files.diskState()).toBeNull();
  await expect(files.reload()).rejects.toThrow('not linked');
  await expect(files.saveCopy(emptyDocument(), 'copy.leather')).rejects.toThrow('not linked');
  expect(invoke).not.toHaveBeenCalled();
  invoke.mockResolvedValueOnce([JSON.stringify({ ...emptyDocument(), ui: { collapsedGroupIds: ['g'] } }), 'Card.leather', 3]);
  const opened = await files.openInFolder('Wallets/Card.leather');
  expect(invoke).toHaveBeenLastCalledWith('open_folder_project', { path: 'Wallets/Card.leather' });
  expect(opened).toMatchObject({ name: 'Card.leather', collapsedGroupIds: ['g'] });
  expect(files.handle).toBe(3);
  invoke.mockResolvedValueOnce('changed');
  expect(await files.diskState()).toBe('changed');
  expect(invoke).toHaveBeenLastCalledWith('project_disk_state', { token: 3 });
  invoke.mockResolvedValueOnce([JSON.stringify(emptyDocument()), 'Card.leather', 6]);
  await files.reload();
  expect(invoke).toHaveBeenLastCalledWith('reload_project', { token: 3 });
  expect(files.handle).toBe(6);
  invoke.mockResolvedValueOnce({ outcome: 'saved', name: 'Card (conflict).leather', token: 7 });
  expect(await files.saveCopy(emptyDocument(), 'Card (conflict).leather')).toEqual({ outcome: 'saved', name: 'Card (conflict).leather' });
  expect(invoke).toHaveBeenLastCalledWith('save_project_copy', expect.objectContaining({ token: 6, name: 'Card (conflict).leather' }));
  expect(files.handle).toBe(7);
});
test("an invalid folder project leaves the previous binding", async () => {
  const files = new ProjectFiles(); files.handle = 2;
  invoke.mockResolvedValueOnce(['not json', 'Bad.leather', 9]);
  await expect(files.openInFolder('Bad.leather')).rejects.toThrow();
  expect(files.handle).toBe(2);
});
test("conflict copies get a timestamped project name", () => {
  const time = new Date(2026, 11, 5, 9, 3, 7);
  expect(conflictCopyName('Wallet.leather', time)).toBe('Wallet (conflict 2026-12-05 09.03.07).leather');
  expect(conflictCopyName('Old.leather.json', time)).toBe('Old (conflict 2026-12-05 09.03.07).leather');
  expect(conflictCopyName('Legacy.JSON', time)).toBe('Legacy (conflict 2026-12-05 09.03.07).leather');
  expect(conflictCopyName('.leather', time)).toBe('Untitled (conflict 2026-12-05 09.03.07).leather');
});
test("an unbound project still tells the desktop save where its last file was", async () => {
  const files = new ProjectFiles(); files.location = 5;
  invoke.mockResolvedValueOnce(null);
  expect(await files.save(emptyDocument(), 'renamed.leather')).toEqual({ outcome: 'cancelled', name: 'renamed.leather' });
  expect(invoke).toHaveBeenLastCalledWith('save_project', expect.objectContaining({ token: null, location: 5 }));
  expect(files.location).toBe(5);
});
test("exports start where the project was last exported and cancelled exports keep that folder", async () => {
  const files = new ProjectFiles(); files.location = 4;
  invoke.mockResolvedValueOnce(2);
  await files.saveExport(new Blob(["pdf"]), 'Belt.pdf');
  expect(invoke).toHaveBeenLastCalledWith('save_artifact', { name: 'Belt.pdf', bytes: [112, 100, 102], exported: null, location: 4 });
  expect(files.exportLocation).toBe(2);
  invoke.mockResolvedValueOnce(null);
  await files.saveExport(new Blob(["svg"]), 'Belt.svg');
  expect(invoke).toHaveBeenLastCalledWith('save_artifact', expect.objectContaining({ exported: 2, location: 4 }));
  expect(files.exportLocation).toBe(2);
});
