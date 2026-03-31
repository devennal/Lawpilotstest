import { test, expect,Locator } from '@playwright/test';

test('dynamic element test', async ({ page }) => {
 

/*await page.goto("https://testautomationpractice.blogspot.com/")

const bt:Locator=page.locator("//button[@name='start' or @name='stop']")

for(let i=1; i<=5; i++){


    await bt.click()
}   */



await page.goto("https://demowebshop.tricentis.com/")

await page.locator('//html[1]/body[1]/div[4]/div[1]/div[2]/ul[1]/li[1]/a[1]').click()



const fiction:Locator=page.locator("//h2/a[contains(@href,'/fiction')]")
const fictionCount=await fiction.count()
console.log("fictionCount: " + fictionCount)



const fictionnames:string[]=await fiction.allTextContents()
console.log("Fiction Names: " + fictionnames)




const computing:Locator=page.locator("//a[contains(text(),'Computing')]")
const comcount=await computing.count()
console.log("Computing Count: " + comcount)


const comnames:string[]=await computing.allTextContents()
console.log("Computing Names: " + comnames)




















})
