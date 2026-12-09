import { test, expect, type Page } from '@playwright/test';
import { manualScreenshot } from './manual-capture';

/**
 * Drives the desktop projects folder UI against stubbed native commands. The stub stands in for
 * the Tauri bridge before the app starts, so desktop startup runs as in the desktop application.
 */
async function desktop(page: Page, replies: Record<string, unknown> = {}) {
  await page.addInitScript((replies) => {
    const w = window as any;
    w.desktopCalls = [];
    w.desktopReplies = replies;
    let callback = 0;
    Object.defineProperty(window, 'isTauri', { value: true, configurable: true });
    w.__TAURI_INTERNALS__ = {
      metadata: { currentWindow: { label: 'main' }, currentWebview: { windowLabel: 'main', label: 'main' } },
      transformCallback: () => ++callback,
      unregisterCallback: () => {},
      invoke: async (command: string, args: unknown) => {
        if (command === 'pending_files' || command.startsWith('plugin:')) return null;
        w.desktopCalls.push([command, args]);
        // `{ queue: [...] }` replies are consumed in order; the last one repeats.
        const value = w.desktopReplies[command];
        const reply = value?.queue ? (value.queue.length > 1 ? value.queue.shift() : value.queue[0]) : value;
        if (reply && typeof reply === 'object' && 'error' in reply) throw reply.error;
        // `{ held: value }` replies wait until the test calls `window.release()`.
        if (reply && typeof reply === 'object' && 'held' in reply) return new Promise((resolve) => { w.release = () => resolve(reply.held); });
        return reply ?? null;
      },
    };
    w.__TAURI_EVENT_PLUGIN_INTERNALS__ = { unregisterListener: () => {} };
  }, replies);
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Rectangle (R)', exact: true })).toBeEnabled();
}
const calls = (page: Page, command: string) =>
  page.evaluate((command) => (window as any).desktopCalls.filter(([name]: [string]) => name === command).map(([, args]: [string, unknown]) => args), command);
const reply = (page: Page, command: string, value: unknown) =>
  page.evaluate(([command, value]) => { (window as any).desktopReplies[command as string] = value; }, [command, value] as const);
const folder = { path: '/home/maker/Vault/Leather', name: 'Leather', available: true };
const project = JSON.stringify({ version: 5, shapes: [] });

test('the website shows no desktop projects folder controls', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Rectangle (R)', exact: true })).toBeEnabled();
  await expect(page.getByRole('button', { name: 'Save to…', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Projects folder' })).toHaveCount(0);
});

test('Settings shows the projects folder compactly and chooses, changes and clears it', async ({ page }) => {
  await desktop(page, { desktop_target: 'linux-x86_64', release_list: [], choose_projects_folder: folder });
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  const section = page.getByRole('region', { name: 'Projects folder' });
  await expect(section).toContainText('Projects folder');
  await expect(section).toContainText('Not set');
  await expect(section.getByRole('button')).toHaveCount(1);
  await section.getByRole('button', { name: 'Choose projects folder', exact: true }).click();
  const name = section.getByText('…/Leather', { exact: true });
  await expect(name).toBeVisible();
  await expect(name).toHaveAttribute('title', folder.path);
  await expect(section).not.toContainText(folder.path);
  await reply(page, 'choose_projects_folder', { path: '/media/sync/Patterns', name: 'Patterns', available: true });
  await section.getByRole('button', { name: 'Change projects folder', exact: true }).click();
  await expect(section.getByText('…/Patterns', { exact: true })).toHaveAttribute('title', '/media/sync/Patterns');
  await section.getByRole('button', { name: 'Clear projects folder', exact: true }).click();
  await expect(section).toContainText('Not set');
  await expect(section.getByRole('button', { name: 'Clear projects folder', exact: true })).toHaveCount(0);
  expect(await calls(page, 'clear_projects_folder')).toHaveLength(1);
  await reply(page, 'choose_projects_folder', { error: 'LPS cannot write to this folder: Permission denied' });
  await section.getByRole('button', { name: 'Choose projects folder', exact: true }).click();
  await expect(section.getByRole('status')).toHaveText('LPS cannot write to this folder: Permission denied');
});

test('an unavailable folder is reported in Settings and the project browser', async ({ page }) => {
  await desktop(page, {
    desktop_target: 'linux-x86_64', release_list: [],
    projects_folder: { ...folder, available: false },
    list_projects: { error: 'The projects folder is unavailable' },
  });
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Projects folder' })).toContainText('Folder unavailable.');
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await page.getByRole('button', { name: 'Open', exact: true }).click();
  const browser = page.getByRole('dialog', { name: 'Projects' });
  await expect(browser.getByRole('status')).toHaveText('The projects folder is unavailable');
  await expect(browser.getByRole('button', { name: 'Choose folder…', exact: true })).toBeVisible();
  await browser.getByRole('button', { name: 'Other location…', exact: true }).click();
  await expect(browser).toBeHidden();
  await expect.poll(() => calls(page, 'open_project')).toEqual([{ requestId: null }]);
});

test('Open lists folder projects, filters them and opens the chosen one @manual', async ({ page }) => {
  await desktop(page, {
    desktop_target: 'linux-x86_64', release_list: [], projects_folder: folder,
    list_projects: {
      truncated: false,
      entries: [
        { path: 'Belt.leather', name: 'Belt.leather', folder: '', modified: 1764927000000, size: 10 },
        { path: 'Wallets/Card holder.leather', name: 'Card holder.leather', folder: 'Wallets', modified: 1764920000000, size: 10 },
        { path: 'Wallets/Bifold wallet.leather', name: 'Bifold wallet.leather', folder: 'Wallets', modified: 1764830000000, size: 10 },
        { path: 'Bags/Tote/Tote bag.leather', name: 'Tote bag.leather', folder: 'Bags/Tote', modified: 1764740000000, size: 10 },
      ],
    },
    open_folder_project: [project, 'Card holder.leather', 4],
  });
  await page.getByRole('button', { name: 'Open', exact: true }).click();
  const browser = page.getByRole('dialog', { name: 'Projects' });
  await expect(browser).toContainText(folder.path);
  const list = browser.getByRole('list', { name: 'Projects in the folder' });
  await expect(list.getByRole('button')).toHaveCount(4);
  await expect(list.getByRole('button').first()).toContainText('Belt');
  await manualScreenshot(browser, "project-browser.png");
  await browser.getByRole('searchbox', { name: 'Filter projects' }).fill('wallets card');
  await expect(list.getByRole('button')).toHaveCount(1);
  await browser.getByRole('searchbox', { name: 'Filter projects' }).fill('missing');
  await expect(browser.getByRole('status')).toHaveText('No projects match “missing”.');
  await browser.getByRole('searchbox', { name: 'Filter projects' }).fill('card');
  await browser.getByRole('searchbox', { name: 'Filter projects' }).press('Enter');
  await expect(browser).toBeHidden();
  expect(await calls(page, 'open_folder_project')).toEqual([{ path: 'Wallets/Card holder.leather' }]);
  await expect(page.getByLabel('Project filename')).toHaveValue('Card holder');
});

test('a save conflict asks which version to keep and a disk change offers Reload @manual', async ({ page }) => {
  await desktop(page, {
    desktop_target: 'linux-x86_64', release_list: [], projects_folder: folder,
    list_projects: { truncated: false, entries: [{ path: 'Belt.leather', name: 'Belt.leather', folder: '', modified: null, size: 10 }] },
    open_folder_project: [project, 'Belt.leather', 1],
    save_project: { queue: [
      { outcome: 'conflict', reason: 'changed', name: 'Belt.leather' },
      { outcome: 'saved', name: 'Belt.leather', token: 2 },
    ] },
    project_disk_state: 'unchanged',
  });
  await page.getByRole('button', { name: 'Open', exact: true }).click();
  await page.getByRole('dialog', { name: 'Projects' }).getByRole('button', { name: /Belt/ }).click();
  await expect(page.getByLabel('Project filename')).toHaveValue('Belt');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  const conflict = page.getByRole('dialog', { name: 'File changed on disk' });
  await expect(conflict).toContainText('Belt.leather');
  await manualScreenshot(conflict, "save-conflict.png");
  await conflict.getByRole('button', { name: 'Overwrite with my version', exact: true }).click();
  await expect(conflict).toBeHidden();
  expect(await calls(page, 'save_project')).toEqual([
    expect.objectContaining({ token: 1, overwrite: false, choose: false }),
    expect.objectContaining({ token: 1, overwrite: true, choose: false }),
  ]);

  await reply(page, 'project_disk_state', 'changed');
  await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  const notice = page.locator('.disk-change');
  await expect(notice).toContainText('Belt.leather was updated on disk.');
  await reply(page, 'reload_project', [project, 'Belt.leather', 3]);
  await notice.getByRole('button', { name: 'Reload', exact: true }).click();
  await expect(notice).toBeHidden();
  expect(await calls(page, 'reload_project')).toEqual([{ token: 2 }]);

  await reply(page, 'project_disk_state', 'missing');
  await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  await expect(notice).toContainText('Belt.leather is no longer on disk.');
  await expect(notice.getByRole('button')).toHaveCount(0);
  await reply(page, 'save_project', { outcome: 'conflict', reason: 'missing', name: 'Belt.leather' });
  await page.keyboard.press('Control+s');
  const missing = page.getByRole('dialog', { name: 'File no longer on disk' });
  await expect(missing.getByRole('button', { name: 'Save to…', exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(missing).toBeHidden();
  await expect(notice).toBeVisible();
});

test('new and renamed projects ask where to save and Save to always does', async ({ page }) => {
  await desktop(page, {
    desktop_target: 'linux-x86_64', release_list: [], projects_folder: folder,
    save_project: { outcome: 'saved', name: 'Untitled.leather', token: 1 },
  });
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect.poll(async () => (await calls(page, 'save_project')).length).toBe(1);
  await expect(page.getByRole('button', { name: 'Save to…', exact: true })).toHaveAttribute('title', 'Save to… (Ctrl/⌘+Shift+S)');
  await page.keyboard.press('Control+Shift+S');
  await expect.poll(async () => (await calls(page, 'save_project')).length).toBe(2);
  // Enter renames and saves.
  await reply(page, 'save_project', null);
  await page.getByLabel('Project filename').fill('Belt');
  await page.getByLabel('Project filename').press('Enter');
  await expect.poll(async () => (await calls(page, 'save_project')).length).toBe(3);
  expect(await calls(page, 'save_project')).toEqual([
    expect.objectContaining({ token: null, location: null, choose: false }),
    expect.objectContaining({ token: 1, location: 1, choose: true }),
    expect.objectContaining({ name: 'Belt.leather', token: null, location: 1, choose: false }),
  ]);
  await expect(page.getByRole('dialog', { name: 'File already exists' })).toHaveCount(0);
});

test('exports start in the project folder, then where the project was last exported', async ({ page }) => {
  test.setTimeout(90000);
  const piece = { id: 'piece', name: 'Piece', kind: 'rectangle', points: [{ x: 0, y: 0 }, { x: 80, y: 40 }], radius: 4, rotation: 0 };
  const printable = JSON.stringify({
    version: 17, shapes: [piece], stitchGroups: [],
    objectTree: [{ kind: 'group', id: 'folder', name: 'Pattern', children: [{ kind: 'object', id: 'piece' }] }],
  });
  await desktop(page, {
    desktop_target: 'linux-x86_64', release_list: [], projects_folder: folder,
    list_projects: { truncated: false, entries: [{ path: 'Belt.leather', name: 'Belt.leather', folder: '', modified: null, size: 10 }] },
    open_folder_project: [printable, 'Belt.leather', 1],
    save_artifact: { queue: [5, null, 5] },
  });
  await page.getByRole('button', { name: 'Open', exact: true }).click();
  await page.getByRole('dialog', { name: 'Projects' }).getByRole('button', { name: /Belt/ }).click();
  await expect(page.getByLabel('Project filename')).toHaveValue('Belt');
  await page.getByRole('button', { name: 'Create print layout', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Create', exact: true }).click();
  await page.getByRole('button', { name: 'Import Piece', exact: true }).click();
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Export print layout' });
  const exportButton = dialog.getByRole('button', { name: 'Export', exact: true });
  await expect(exportButton).toBeEnabled({ timeout: 40000 });
  for (let n = 1; n <= 3; n++) {
    await exportButton.click();
    await expect.poll(async () => (await calls(page, 'save_artifact')).length).toBe(n);
  }
  const exports = await calls(page, 'save_artifact');
  expect(exports.map(({ name, exported, location }: any) => ({ name, exported, location }))).toEqual([
    { name: 'A4.pdf', exported: null, location: 1 },
    { name: 'A4.pdf', exported: 5, location: 1 },
    { name: 'A4.pdf', exported: 5, location: 1 },
  ]);
});

test('reopening the project browser never offers the previous list while loading', async ({ page }) => {
  const entry = (name: string) => ({ path: name, name, folder: '', modified: null, size: 10 });
  await desktop(page, {
    desktop_target: 'linux-x86_64', release_list: [], projects_folder: folder,
    list_projects: { truncated: false, entries: [entry('Belt.leather')] },
  });
  await page.getByRole('button', { name: 'Open', exact: true }).click();
  const browser = page.getByRole('dialog', { name: 'Projects' });
  const list = browser.getByRole('list', { name: 'Projects in the folder' });
  await expect(list.getByRole('button')).toHaveText([/Belt/]);
  await browser.getByRole('button', { name: 'Close', exact: true }).click();
  await reply(page, 'list_projects', { held: { truncated: false, entries: [entry('Card.leather')] } });
  await page.getByRole('button', { name: 'Open', exact: true }).click();
  await expect(browser.getByRole('status')).toHaveText('Loading projects…');
  await expect(list).toHaveCount(0);
  await browser.getByRole('searchbox', { name: 'Filter projects' }).press('Enter');
  await expect(browser).toBeVisible();
  await page.evaluate(() => (window as any).release());
  await expect(list.getByRole('button')).toHaveText([/Card/]);
  expect(await calls(page, 'open_folder_project')).toEqual([]);
});
