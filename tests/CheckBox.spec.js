import { test, expect } from '@playwright/test';

test("CheckBox",async({page})=> {

   await page.goto("https://testautomationpractice.blogspot.com/", { waitUntil: 'domcontentloaded' })

   await page.waitForSelector('#sunday')
   await  page.locator('#sunday').check()
  //single checkbox
   await expect(page.locator('#sunday')).toBeChecked()
   expect(page.locator('#sunday').isChecked).toBeTruthy()

   //Multiple checkbox

   const checkboxLocators= ["#sunday","#monday","#friday"]

   for (const locator of checkboxLocators){
    await page.locator(locator).click()

   }
   


})