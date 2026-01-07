const {test,expect}= require('@playwright/test')

test("Radiobutton",async({page})=>{
 await page.goto("https://testautomationpractice.blogspot.com/")

 await page.locator("//input[@id='male']").check();
 
 await expect( page.locator("//input[@id='male']")).toBeChecked();
 expect(await page.locator("//input[@id='male']").isChecked()).toBeTruthy();

 await page.locator("//input[@id='female']".isChecked()).toBeTruthy()

})

