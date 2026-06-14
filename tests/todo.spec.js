import { test, expect } from '@playwright/test';

async function resetTasks(request) {
  await request.post('http://localhost:3001/api/tasks/reset');
}

async function createTask(page, { title, description, dueDate, priority }) {
  await page.goto('/create');
  await page.fill('#title', title);
  await page.fill('#description', description);
  await page.fill('#dueDate', dueDate);
  await page.selectOption('#priority', priority);
  await page.click('button[type="submit"]');
}

async function openMenuAndNavigate(page, destination) {
  await page.click('text=Menu');
  await page.click(`text=${destination}`);
}

test.beforeEach(async ({ request }) => {
  await resetTasks(request);
});

test('first time user sees empty home page', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Home');
  await expect(page.locator('.empty-message')).toHaveText('You have no tasks.');
});

test('user can create a new task', async ({ page }) => {
  await createTask(page, {
    title: 'Buy groceries',
    description: 'Get milk and eggs',
    dueDate: '2026-06-15',
    priority: 'high',
  });

  await expect(page).toHaveURL('/');
  await expect(page.locator('.task-title')).toHaveText('Buy groceries');
  await expect(page.locator('.task-description')).toHaveText('Get milk and eggs');
  await expect(page.locator('.task-date')).toHaveText('Due: 2026-06-15');
  await expect(page.locator('.task-priority')).toHaveText('Priority: high');
});

test('user can edit a task', async ({ page }) => {
  await createTask(page, {
    title: 'Original title',
    description: 'Original description',
    dueDate: '2026-06-10',
    priority: 'low',
  });

  await page.click('.edit-button');
  await expect(page).toHaveURL(/\/edit\/\d+/);

  await page.fill('#title', 'Updated title');
  await page.fill('#description', 'Updated description');
  await page.fill('#dueDate', '2026-06-20');
  await page.selectOption('#priority', 'medium');
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL('/');
  await expect(page.locator('.task-title')).toHaveText('Updated title');
  await expect(page.locator('.task-description')).toHaveText('Updated description');
  await expect(page.locator('.task-date')).toHaveText('Due: 2026-06-20');
  await expect(page.locator('.task-priority')).toHaveText('Priority: medium');
});

test('user can delete and restore a task', async ({ page }) => {
  await createTask(page, {
    title: 'Task to delete',
    description: 'Will be deleted',
    dueDate: '2026-07-01',
    priority: 'medium',
  });

  await page.click('.delete-button');
  await expect(page.locator('.empty-message')).toHaveText('You have no tasks.');

  await openMenuAndNavigate(page, 'Deleted');
  await expect(page).toHaveURL('/deleted');
  await expect(page.locator('.task-title')).toHaveText('Task to delete');

  await page.click('.restore-button');
  await expect(page.locator('.empty-message')).toHaveText('You have no deleted tasks.');

  await openMenuAndNavigate(page, 'Home');
  await expect(page).toHaveURL('/');
  await expect(page.locator('.task-title')).toHaveText('Task to delete');
});

test('user can complete and restore a task', async ({ page }) => {
  await createTask(page, {
    title: 'Task to complete',
    description: 'Will be completed',
    dueDate: '2026-08-01',
    priority: 'low',
  });

  await page.click('.complete-button');
  await expect(page.locator('.empty-message')).toHaveText('You have no tasks.');

  await openMenuAndNavigate(page, 'Completed');
  await expect(page).toHaveURL('/completed');
  await expect(page.locator('.task-title')).toHaveText('Task to complete');

  await page.click('.restore-button');
  await expect(page.locator('.empty-message')).toHaveText('You have no completed tasks.');

  await openMenuAndNavigate(page, 'Home');
  await expect(page).toHaveURL('/');
  await expect(page.locator('.task-title')).toHaveText('Task to complete');
});
