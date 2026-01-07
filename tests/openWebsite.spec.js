const { test, expect } = require('@playwright/test');

test('Launch a website', async ({ page }) => {
  // Navigate to the website
  await page.goto("./");

  // Verify the page title (optional)
  await expect(page).toHaveTitle(/Galderma: Advancing dermatology for every skin story/,{timeout: 10000});
  const pageTitle= await page.title();
  console.log('Pagetitle :',pageTitle);

  await expect(page).toHaveURL('https://live-corporate-galderma.pantheonsite.io/',{timeout: 10000});
  const pageUrl= await page.url();
  console.log('Page Url :',pageUrl)
  await page.close();

//   // Wait for a few seconds (optional)
//   await page.waitForTimeout(2000);
});