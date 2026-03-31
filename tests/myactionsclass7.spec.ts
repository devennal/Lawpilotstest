import{test,expect,Locator} from "@playwright/test"

test("text input action", async ({ page }) => {
  
  await page.goto('https://lawpilots.eu/');
  await page.getByTestId('name-input').fill('devendra.nallapothu+65@lawpilots.com');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('textbox', { name: 'Password*' }).fill('Devendranaidu@306');
  await page.getByRole('button', { name: 'Login and continue to course ' }).click();
  await page.getByRole('link', { name: 'Learners' }).click();
  await page.getByRole('row', { name: 'Devendra QA devendra.' }).getByRole('checkbox').check();
  
  // Click dropdown
await page.getByRole('button', { name: 'Choose action' }).click();

// Locate menu items
const menuItems = page.locator('//ul[@role="menu"]//li[@role="menuitem"]');

// Validate count
await expect(menuItems).toHaveCount(5);
console.log(await menuItems.count());
const count = await menuItems.count();

for (let i = 0; i < count; i++) {
  const menuItem = await menuItems.nth(i);
  console.log(await menuItem.textContent());
}

 await page.getByRole('menuitem', { name: 'Unassign all courses' }).click();
  
await page.locator("//button[normalize-space()='Unassign']").click()

});

    




