import { test, expect } from '@playwright/test';

test('my test', async ({ page }) => {

  await page.goto('https://lawpilots.eu/');


  const emailInput = page.getByLabel('Business email');
  const emailbtn = page.getByRole('button', { name: /Continue/i });

  const loginData = [
    { email: "", password: "", expected: "Tenant not found." },
    { email: "testemail.com", password: "Test@123", expected: "Tenant not found." },
    { email: "test@", password: "Test@123", expected: "Tenant not found." },
    { email: "@domain.com", password: "Test@123", expected: "Tenant not found." },
    { email: "abc@xyz.com", password: "Test@123", expected: "Tenant not found." },

    { email: process.env.USER_EMAIL!, password: "", expected: "Invalid password." },
    { email: process.env.USER_EMAIL!, password: "wrong123", expected: "Invalid password." },
    { email: process.env.USER_EMAIL!, password: "123", expected: "Invalid password." },

    { email: process.env.USER_EMAIL!, password: process.env.PASSWORD!, expected: "Success" }
  ];

  for (const data of loginData) {

    console.log(`Testing Login: "${data.email}" | Password: "${data.password}" | Expected: "${data.expected}"`);

    await page.goto('https://lawpilots.eu/'); // reset state each iteration
   

    await emailInput.fill(data.email);
    
    await emailbtn.click();
  

    // ✅ Handle invalid email cases
    if (data.expected === "Tenant not found.") {
      await expect(page.getByText("Tenant not found.")).toBeVisible();
    
      continue;
    }

    // ✅ Password step
    const passwordInput = page.locator('#password');
    await passwordInput.fill(data.password);
   

    const toggleBtn = page.locator("#password-toggle");

    // Show password
    await toggleBtn.click();
    
    await expect(passwordInput).toHaveAttribute("type", "text");
    
    // Hide password
    await toggleBtn.click();
    await expect(passwordInput).toHaveAttribute("type", "password");
    await page.getByText("Login and continue to course").click();
   

    // ✅ Validation
    if (data.expected === "Invalid password.") {
      await expect(page.getByText(/Invalid/i)).toBeVisible();
    } 
    else if (data.expected === "Password required") {
      await expect(passwordInput).toBeVisible();
    } 
    else if (data.expected === "Success") {
      await expect(page).not.toHaveURL(/login/i);
    }
    

  }




});