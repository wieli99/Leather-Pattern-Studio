import { test, expect, type Page } from '@playwright/test';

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
  await expect(page.getByRole('button', { name: 'Save as…', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Projects folder' })).toHaveCount(0);
});

test('Settings chooses and clears the projects folder', async ({ page }) => {
  await desktop(page, { desktop_target: 'linux-x86_64', release_list: [], choose_projects_folder: folder });
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  const section = page.getByRole('region', { name: 'Projects folder' });
  await expect(section).toContainText('Not set. Open and Save use file dialogs.');
  await section.getByRole('button', { name: 'Choose…', exact: true }).click();
  await expect(section).toContainText(folder.path);
  await section.getByRole('button', { name: 'Clear', exact: true }).click();
  await expect(section).toContainText('Not set.');
  expect(await calls(page, 'clear_projects_folder')).toHaveLength(1);
  await reply(page, 'choose_projects_folder', { error: 'LPS cannot write to this folder: Permission denied' });
  await section.getByRole('button', { name: 'Choose…', exact: true }).click();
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

test('Open lists folder projects, filters them and opens the chosen one', async ({ page }) => {
  await desktop(page, {
    desktop_target: 'linux-x86_64', release_list: [], projects_folder: folder,
    list_projects: {
      truncated: false,
      entries: [
        { path: 'Belt.leather', name: 'Belt.leather', folder: '', modified: 1764927000000, size: 10 },
        { path: 'Wallets/Card holder.leather', name: 'Card holder.leather', folder: 'Wallets', modified: 1764920000000, size: 10 },
      ],
    },
    open_folder_project: [project, 'Card holder.leather', 4],
  });
  await page.getByRole('button', { name: 'Open', exact: true }).click();
  const browser = page.getByRole('dialog', { name: 'Projects' });
  await expect(browser).toContainText(folder.path);
  const list = browser.getByRole('list', { name: 'Projects in the folder' });
  await expect(list.getByRole('button')).toHaveCount(2);
  await expect(list.getByRole('button').first()).toContainText('Belt');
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

test('a save conflict asks which version to keep and a disk change offers Reload', async ({ page }) => {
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
  await expect(missing).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(missing).toBeHidden();
  await expect(notice).toBeVisible();
});

test('Save as asks for a destination and a new project never silently replaces a file', async ({ page }) => {
  await desktop(page, {
    desktop_target: 'linux-x86_64', release_list: [], projects_folder: folder,
    save_project: { outcome: 'conflict', reason: 'exists', name: 'Untitled.leather' },
  });
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  const exists = page.getByRole('dialog', { name: 'File already exists' });
  await expect(exists).toContainText('Untitled.leather already exists in the projects folder.');
  await reply(page, 'save_project', { outcome: 'saved', name: 'Untitled.leather', token: 1 });
  await exists.getByRole('button', { name: 'Replace it', exact: true }).click();
  await expect(exists).toBeHidden();
  await page.getByRole('button', { name: 'Save as…', exact: true }).click();
  await expect.poll(async () => (await calls(page, 'save_project')).length).toBe(3);
  expect(await calls(page, 'save_project')).toEqual([
    expect.objectContaining({ token: null, overwrite: false, choose: false }),
    expect.objectContaining({ token: null, overwrite: true, choose: false }),
    expect.objectContaining({ token: 1, overwrite: false, choose: true }),
  ]);
});
