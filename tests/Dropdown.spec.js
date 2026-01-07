const {test,expect} = require('@playwright/test');

test("SelectDropdown",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    // await page.locator("#country").selectOption({label:'India'});

    // await page.waitForTimeout(5000);

    //Check options in the dropdown
    const options = page.locator("#country option")
    await expect(options).toHaveCount(10)

    //check no of option in the dropdown

    



})