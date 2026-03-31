import{test,expect,Locator} from '@playwright/test'

test("Login test",async({page})=> {

await page.goto("https://lawpilots.eu/")
await expect(page).toHaveTitle("Lawpilots My Account")
await expect(page).toHaveURL("https://lawpilots.eu")

/* Verifying logo----- storing variable and verifying visibility*/
const logo:Locator= page.locator("//div[@class='MuiBox-root css-1yrfi8f']//*[name()='svg']")
await expect(logo).toBeVisible()

/*Verifying text ---- without storing variable*/
await expect(page.getByText('Log in with your business email.')).toBeVisible()
  
/*login*/
await page.getByLabel('Business email *').fill('devendra.nallapothu@lawpilots.com');
await (page.getByRole('button', { name: /Continue/i })).click();   /*click "continue" button*/
await page.locator('span:has-text("Log in with your Google account")')

await page.screenshot({ path: 'screenshot.png' });


})  

test("Email input test",async({page})=> {

await page.goto("https://lawpilots.eu/")

const emailInput: Locator = await page.getByLabel('Business email *');
await emailInput.fill('devendra.nallapothu+65@lawpilots.com');
await (page.getByRole('button', { name: /Continue/i })).click();

const pswdInput = await page.locator('//input[@id="password"]').fill(process.env.PASSWORD!);

const toggleBtn = page.locator("//button[@id='password-toggle']");
const passwordInput = page.locator("input[type='password'], input[type='text']");
// Show password
await toggleBtn.click();
console.log("Password is now visible.", await passwordInput.getAttribute("type"));
// Validate visible (type = text)
await expect(passwordInput).toHaveAttribute("type", "text");
// Hide password
await toggleBtn.click();
// Validate hidden (type = password)
await expect(passwordInput).toHaveAttribute("type", "password");
console.log("Password is now hidden.", await passwordInput.getAttribute("type"));

await page.locator('//span[normalize-space()="Login and continue to course"]').click();
await expect(page).toHaveURL("https://testuser.lawpilots.eu/home");
/*const errorMessage = page.getByText('Tenant not found.');
await expect(errorMessage).toBeVisible();
console.log("Error message is visible.", await errorMessage.textContent());
await emailInput.clear()*/

})

test("Invalid email test",async({page})=> {

await page.goto("https://lawpilots.eu/")

const emailInput: Locator = await page.getByLabel('Business email *');
const emailbtn: Locator = await page.getByRole('button', { name: /Continue/i });

const testData =[

    { value: "", expected: "Tenant not found." },
    { value: "testemail.com", expected: "Tenant not found." },
    { value: "test@", expected: "Tenant not found." },
    { value: "@domain.com", expected: "Tenant not found." },
    { value: "test@domain", expected: "Tenant not found." },
    { value: "test@@domain.com", expected: "Tenant not found." },
    { value: "test @domain.com", expected: "Tenant not found." },
    { value: "abc@xyz.com", expected: "Tenant not found." }

]

for (const data of testData) {

    console.log(`Testing Email: "${data.value}" -> Expected: "${data.expected}"`);

    await emailInput.fill(data.value);
    await emailbtn.click();

    // Handle specific known error
    if (data.expected === "Tenant not found.") {
      await expect(page.getByText("Tenant not found.")).toBeVisible();
    } else {
      // Generic validation (UI dependent)
      await expect(emailInput).toBeVisible();
    }

    await emailInput.clear();
  }

})

test.only("valid email and password test", async ({ page }) => {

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