const { test, expect } = require('@playwright/test');
const taskData = require('./data/tasks.json');

const APP_URL = 'https://animated-gingersnap-8cf7f2.netlify.app/';
const USERNAME = 'admin';
const PASSWORD = 'password123';

test.describe('Asana Demo App – Task Verification', () => {

  // Login (same for each test case)
  test.beforeEach(async ({ page }) => {
    await page.goto(APP_URL, {waitUntil: 'networkidle'});
    await page.fill('#username', USERNAME);
    await page.fill('#password', PASSWORD);
    await page.locator('button:has-text("Sign in")').click();
  });

  // For loop for each task
  taskData.forEach(({ app, task, column, tags }) => {

    // Create seperate test for each item in tasks.json
    test(`Verify "${task}" in "${column}" (${app})`, async ({ page }) => {

      // Navigate to correct page in app
      await page.getByRole('button', { name: app }).click();

      // Locate column
      const columnContainer = page.getByRole('heading', { name: column }).locator('..');

      // Locate task card
      const taskCard = columnContainer.locator('div', { hasText: task }).first();

      // Verify task exists
      await expect(taskCard).toBeVisible();

      // Verify tag(s)
      for (const tag of tags) {
        await expect(taskCard.locator('span', { hasText: tag })).toBeVisible();
      }
    });
  });
});





////////////////////// SINGLE USE CASE EXAMPLE //////////////////////////////

// const { test, expect } = require('@playwright/test');

// const APP_URL = 'https://animated-gingersnap-8cf7f2.netlify.app/';
// const USERNAME = 'admin';
// const PASSWORD = 'password123';

// test('Asana Demo App - Data-driven task verification', async ({page}) => {

//   // Login
//   await page.goto(APP_URL, {waitUntil: 'networkidle'});
//   await page.fill('#username', USERNAME);
//   await page.fill('#password', PASSWORD);
//   await page.locator('button:has-text("Sign in")').click();

//   // Navigate to "Web Application" page
//   await page.getByRole('button', { name: 'Web Application' }).click();

//   // Locate column
//   const todoColumn = page.getByRole('heading', {name: 'To Do'}).locator('..')

//   // Locate task card
//   const taskCard = todoColumn.locator('div', {hasText: 'Implement user authentication'}).first();

//   // Verify task exists
//   // await expect(todoColumn.getByText('Implement user authentication')).toBeVisible();
//   await expect(taskCard).toBeVisible();

//   // Verify tags
//   await expect(taskCard.getByText('Feature')).toBeVisible();
//   await expect(taskCard.getByText('High Priority')).toBeVisible();
// });




