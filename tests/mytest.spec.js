// import {test,expect} from '@playwright/test'

const {test,expect} = require('@playwright/test');

test('Test1', async({page})=>{

    await page.goto('https://www.demoblaze.com/');


    const PageTitle = page.title();
    console.log("Pagetitle is :", PageTitle);

    await expect(page).toHaveTitle("STORE");
    await expect(page).toHaveURL("https://www.demoblaze.com/");

    



})
