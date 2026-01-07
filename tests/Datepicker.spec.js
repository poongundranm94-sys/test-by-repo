import{test,expect}from '@playwright/test'

test("Datepicker",async({page})=>{


    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.fill('//input[@id="datepicker"]','08/27/2025')
    await page.waitForTimeout(5000)

    await page.fill('//input[@id="txtDate"]','06/27/2022')
    await page.waitForTimeout(5000)
})