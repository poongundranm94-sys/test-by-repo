import { test, expect } from '@playwright/test';


test("Autosuggest",async({page}) =>{

    await page.goto('https://www.redbus.in/');


    await page.locator("//div[contains(text(), 'From')]").click();


    await page.waitForTimeout(3000);



})








