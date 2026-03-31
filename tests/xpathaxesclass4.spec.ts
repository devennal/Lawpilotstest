import { test, expect,Locator } from '@playwright/test';

test('xpathaxes', async ({ page }) => {

await page.goto("https://www.w3schools.com/html/html_tables.asp")

//Self axis- select <td> element that contains "germany"

const germanycell:Locator=page.locator("//td[text()='Germany']") 
console.log("Text content of Germany cell: " + await germanycell.textContent())   
await expect(germanycell).toHaveText("Germany")

//parent axis-get parent <tr> of the "germany" cell
const germanyrow:Locator=page.locator("//td[text()='Germany']/parent::tr")
await expect(germanyrow).toContainText("Maria Anders")
console.log("Text content of Germany row: " + await germanyrow.allTextContents())

//child axis- select all <td> elements within the "germany" row
const germanycells:Locator=page.locator("//td[text()='Germany']/parent::tr/child::td")
await expect(germanycells).toHaveCount(3)
console.log("Text contents of Germany cells: " + await germanycells.allTextContents())


//descendant axis- select all <td> elements that are descendants of the "germany" row
const germanycellsdescendant:Locator=page.locator("//table[@id='customers']/descendant::td")
await expect(germanycellsdescendant).toHaveCount(18)


//ancestor axis- select all <tr> elements that are ancestors of the "germany" cell
const germanyrows:Locator=page.locator("//td[text()='Germany']/ancestor::table")
await expect(germanyrows).toHaveAttribute("id", "customers")
console.log("Text contents of Germany ancestor rows: " + await germanyrows.allTextContents())

//following axis- select all <td> elements that follow the "germany" cell
const germanycellsfollowing:Locator=page.locator("//td[normalize-space()='Germany']/following::td[1]")
await expect(germanycellsfollowing).toHaveText("Centro comercial Moctezuma")

//preceding axis- select all <td> elements that precede the "germany" cell
const germanycellspreceding:Locator=page.locator("//td[text()='Germany']/preceding::td[1]")
await expect(germanycellspreceding).toHaveText("Maria Anders")


// preceding sibling axis- select all <td> elements that are preceding siblings of the "germany" cell
const germanycellsprecedingsibling:Locator=page.locator("//td[text()='Germany']/preceding-sibling::td")
expect (germanycellsprecedingsibling).toHaveCount(2)
await expect(germanycellsprecedingsibling.nth(0)).toHaveText("Alfreds Futterkiste")
await expect(germanycellsprecedingsibling.nth(1)).toHaveText("Maria Anders")



})