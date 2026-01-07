const {test,expect} = require('@playwright/test')


test("InputBox",async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/")

await expect(page.locator('#name')).toBeVisible()
await expect(page.locator('#name')).toBeEmpty()
await expect(page.locator('#name')).toBeEditable()
await expect(page.locator('#name')).toBeEnabled()

await page.locator('#name').fill('Test')

await expect(page.locator('#name')).toBeEmpty()








})