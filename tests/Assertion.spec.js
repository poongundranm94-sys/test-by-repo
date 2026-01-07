const {test,expect} = require('@playwright/test')

test('AssertionTest',async({page})=>{

await page.goto('https://demo.nopcommerce.com/register')
// await page.pause()
await expect(page).toHaveURL('https://demo.nopcommerce.com/register')
await expect(page).toHaveTitle('nopCommerce demo store. Register')

const logoElement = page.locator('.header-logo')
await expect(logoElement).toBeVisible()

const searchItems = page.locator('#small-searchterms')
await expect(searchItems).toBeEnabled()

const radioButton = page.locator('#gender-male')
await radioButton.click()
await expect(radioButton).toBeChecked()

const checkBox = page.locator('#Newsletter')
await expect(checkBox).toBeChecked()

const submitButton = page.locator('#register-button')
await expect(submitButton).toHaveAttribute('type','submit')

const text = page.locator('.page-title h1')
await expect(text).toHaveText('Register')
await expect(text).toContainText('Reg')

const emailCheckBox= page.locator('#Email')
await emailCheckBox.fill('test@demo.com')
await expect(emailCheckBox).toHaveValue('test@demo.com')

})