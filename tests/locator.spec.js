import{test,expect}from 'playwright/test'

test('locator',async ({page})=>{
   await page.goto("https://demoblaze.com/")
 //Click login button
   await page.locator('id=login2').click()

  
   await page.locator('#loginusername').fill("Puvi")
   await page.fill("input[id='loginpassword']",'Test@123')

   //await page.waitForTimeout(5000)
   await page.locator("//button[text()='Log in']").click()

  const logoutButton = await page.locator('#logout2')
  await expect(logoutButton).toBeVisible()
  


   await page.close()
}

)