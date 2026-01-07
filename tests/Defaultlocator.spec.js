const { test, expect } = require('@playwright/test')



test('Defaultlocator', async ({ page }) => {


    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    //get by alt text
    const logo = page.getByAltText('company-branding')
    await expect(logo).toBeVisible()

    //get by placeholder
    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('password').fill('admin123')

    //get by label
    await page.getByRole('button', { type: 'submit' }).click()

    const text = page.locator('//p[text()="Employee Distribution by Location"]')
    console.log(text)

    await expect(text).toBeVisible('Employee Distribution by Location')

    await page.locator("//button[@title='Apply Leave']").click()


    const texts = await page.locator("//div[@class='orangehrm-card-container']").textContent()
    console.log(texts)




}



)