import {test, expect,Locator } from "@playwright/test";

test('xpath test', async ({ page }) => {

await page.goto("https://demowebshop.tricentis.com/")

const logo:Locator= page.locator("//html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]")
await expect(logo).toBeVisible()


const relativepath:Locator=page.locator("//img[@alt='Tricentis Demo Web Shop']")
await expect(relativepath).toBeVisible()


/* contains */
const products:Locator=page.locator("//h2/a[contains(@href,'computer')]")  
const Productscount: number= await products.count()     /* product count*/
console.log("Number of computer products found",Productscount)
expect (Productscount).toBeGreaterThan(0)

/* extrat the product name sinlge value use text content*/
console.log("Product name:", await products.first().textContent())
console.log("Last product name:", await products.last().textContent())
console.log("Nth product name:", await products.nth(2).textContent())

/* all produt names use alltextcontent*/

const allProductNames: string[] = await products.allTextContents()
console.log("All product names:", allProductNames)     /* this generate will array format we canot extract*/
/*for(let i=0; i<allProductNames.length; i++){
    console.log(`Product ${i+1}: ${allProductNames[i]}`)
}*/

/* start with first name finding product    example: build computer  so first name is  "build"*/

const builtproducts:Locator=page.locator("//h2/a[starts-with(@href,'/build')]")
const count: number = await builtproducts.count()
expect(count).toBeGreaterThan(0)
console.log("Number of build products found:", count)

/*text function-- using this verified register is visible*/
const reglink:Locator=page.locator("//a[text()='Register']")  
await expect (reglink).toBeVisible()


/* text and last elemtn*/

const lastitem:Locator=page.locator("//div[@class='column follow-us']//li[last()]").last()
await expect(lastitem).toBeVisible()
console.log("Last item found:", await lastitem.textContent())


















})
