import{test,expect,Locator} from '@playwright/test'

test("Verify css locator",async({page})=> {


await page.goto("https://demowebshop.tricentis.com/apparel-shoes")

expect(page.locator("input#small-searchterms")).toBeVisible
// tag with id: tag#id or #id
await page.locator("input#small-searchterms").fill("T-Shirts")
// tag with class: tag.class or .class
await page.locator("input.search-box-text").fill("Computer")

//tag attributevalue: tag[attribute=value]    

await page.locator("input[name='q']").fill("Electronics")

// tag with class and attribute:   tag.class[attribute=value] or .class[attribute=value]
await page.locator(".search-box-text[name='q']").fill("Blue Jeans   ")



})