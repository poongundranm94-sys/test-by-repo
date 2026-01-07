import{test,expect} from 'playwright/test'

test ('Mutiple locator', async({page})=> {


   await page.goto("https://www.hogarth.com/careers")
   
   //await page.close

   await page.waitForSelector('.career-item .job-title')
   const links = await page.$$('.career-item .job-title')

   for(const link of links)
   {
    const textContent= await link.textContent();
    console.log(textContent)

   }
  await page.close()
}

)