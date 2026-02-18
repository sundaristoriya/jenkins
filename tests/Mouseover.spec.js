const {test,expect} = require ('@playwright/test')

test('Mousehover', async ({page})=>{

    await page.goto('https://demo.nopcommerce.com/register');

   const display = await page.locator('//div//a[@class="menu__link"]');

   const desktop = await page.locator("//div[@class='header-menu']//div//div//div/div//a");


   await display.hover();
   await desktop.hover();






})