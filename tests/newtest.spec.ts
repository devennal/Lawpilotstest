import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://lawpilots.eu/');
  await page.getByTestId('name-input').click();
  await page.getByTestId('name-input').fill('devendra.nallapothu+65@lawpilots.com');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('textbox', { name: 'Password*' }).click();
  await page.getByRole('textbox', { name: 'Password*' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password*' }).fill('D');
  await page.getByRole('textbox', { name: 'Password*' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password*' }).fill('Devendranaidu@306');
  await page.getByRole('button', { name: 'Login and continue to course' }).click();
  await page.getByRole('link', { name: 'Learners' }).click();
  await page.getByRole('row', { name: 'Devendra Nallapothu devendra.nallapothu+003@lawpilots.com' }).getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Choose action' }).click();
  await page.getByRole('menuitem', { name: 'Assign courses' }).click();
  await page.getByRole('checkbox', { name: 'tu' }).first().check();
  await page.getByRole('button', { name: 'Assign and send invitations' }).click();



  
});