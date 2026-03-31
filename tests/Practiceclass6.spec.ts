import { test, expect,Locator } from "@playwright/test";

test("My Test", async ({ page }) => {

  await page.goto("https://demowebshop.tricentis.com/");

  const radioButtonLegend = page.locator('strong:has-text("COMMUNITY POLL")');

  await expect(radioButtonLegend).toBeVisible();


 const reviews=['Excellent', 'Good', 'Poor','Very bad'];
 const rev:Locator[] = reviews.map(index => page.getByLabel(index));
expect(rev.length).toBe(4);


// select all the check boxes//


 for(const review of rev) {
  await review.check();
  await expect(review).toBeChecked();
 }

// check last two reviews

for(let i = rev.length - 2; i < rev.length; i++) {
  await rev[i].check();
  await expect(rev[i]).toBeChecked();
}


  //toggle checkbox: if checked, uncheck: if unchecked, check// 


for(const reviewcheck of rev) {
  
if(await reviewcheck.isChecked())
{
    await reviewcheck.uncheck()
    await expect(reviewcheck).not.toBeChecked();
}
else{

    await reviewcheck.check()
    await expect(reviewcheck).toBeChecked();
}

}





});