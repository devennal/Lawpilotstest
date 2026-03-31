import{test,expect,Locator} from '@playwright/test'

test("Verify login functionality",async({page})=> {


await page.goto("https://qatrexlab.empowerqlm.com/Core/User/Login?showfield")

await page.locator("(//input[@id='Username'])[1]").fill("test")
await page.locator("//input[@id='Password']").fill("123")
await page.locator("//input[@value='remember-me']").click()
await page.locator("//button[normalize-space()='Sign in']").click()
await expect(page).toHaveURL("https://qatrexlab.empowerqlm.com/#/Labwork/Home/Dashboard")


})