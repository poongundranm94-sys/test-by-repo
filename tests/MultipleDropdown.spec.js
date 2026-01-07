
import { test, expect } from '@playwright/test';


test("Multipledropdown", async ({ page }) => {
 
  await page.goto('https://www.galderma.com/contact-us');


  const acceptCookiesButton = page.locator('button:has-text("Accept All")'); 
  if (await acceptCookiesButton.isVisible()) {
    await acceptCookiesButton.click();
  }

 
  await page.locator('#edit-field-country-multi-recipients').selectOption({ label: 'India' });

 
  const selectedValue = await page.locator('#edit-field-country-multi-recipients').inputValue();
  console.log('Selected country:', selectedValue);


  const Options =await page.$$('#edit-field-country-multi-recipients');
  
  for (const option of Options){



    console.log(await option.textContent())
  }

  await page.waitForTimeout(3000)
});
