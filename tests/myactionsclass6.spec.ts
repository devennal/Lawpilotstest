import{ test, expect, Locator } from "@playwright/test";

test("My Test", async ({page}) => {

await page.goto("https://testautomationpractice.blogspot.com/")

// Text input/text box/ input box  line 8-19//
 const nameInput = await page.locator("#name")
 await expect(nameInput).toBeVisible()
 await expect(nameInput).toBeEnabled()

  const maxLength = await nameInput.getAttribute("maxlength")
  await expect(maxLength).toBe("15")

  nameInput.fill("John Doe")

  const eneterdvalue: String = await nameInput.inputValue()
  console.log("Entered value: " , eneterdvalue)
  await expect(eneterdvalue).toBe("John Doe")

  await page.waitForTimeout(3000)
  // radio buttons//
})

 test("My radio button test", async ({page}) => {


 await page.goto("https://testautomationpractice.blogspot.com/")



const maleRadio = await page.locator("#male")
await expect(maleRadio).toBeVisible()
await expect(maleRadio).toBeEnabled()
expect (await maleRadio.isChecked()).toBe(true)
await expect(maleRadio).toBeChecked()


await page.waitForTimeout(3000)


})


// check box actions//

test.only("My check box test", async ({page}) => {

  await page.goto("https://testautomationpractice.blogspot.com/")

  // 1.select check specific check box (sunday)
 const sundayCheckbox = await page.locator("#sunday")
  await sundayCheckbox.check()
  await expect(sundayCheckbox).toBeChecked()

/*


*/

 // 2.select all the check boxes and assert each is checked//

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const checkboxes: Locator[] = days.map(index => page.getByLabel(index))
   expect(checkboxes.length).toBe(7)


// 3.select all the check boxes//
  for (const checkbox of checkboxes) {
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  }

 //4. uncheck last 3 check boxes//

  for (const checkbox of checkboxes.slice(-3)) {
    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
  }


// 5.toggle checkbox: if checked, uncheck: if unchecked, check//

for (const checkbox of checkboxes) 
    {
     if(await checkbox.isChecked()) 
    {
       await checkbox.uncheck();
       await expect(checkbox).not.toBeChecked();
    }

    else
        {
        await checkbox.check();
        await expect(checkbox).toBeChecked();
    }
    
  }
 
  // 6.select checkbox by index(1,3,6)--- like randomely//

  const checkboxesToSelect = [1, 3, 6];

  for(const i of checkboxesToSelect) 
  {
   await checkboxes[i].check()
   await expect(checkboxes[i]).toBeChecked()

  }

// 7. select the checkbox based on the label//

const weekname:string="Sunday"

 for(const label of days)
{
    if(label.toLocaleLowerCase() === weekname.toLocaleLowerCase())
    {
        await page.getByLabel(label).check();
        await expect(page.getByLabel(label)).toBeChecked();
    }
}



  await page.waitForTimeout(3000)


})
