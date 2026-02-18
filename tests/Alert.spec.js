const {test, expect } = require("@playwright/test")


test ('Alert test',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Enabling dialog windo handler
    page.on('dialog',async dialog=>{

        expect(dialog.type()).toContain('alert');
        expect(dialog.message()).toContain('I am an alert box!');
        await dialog.accept();

    })

    await page.click('//button[@id="alertBtn"]');
    await page.waitForTimeout(3000);



} );