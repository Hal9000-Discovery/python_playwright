const { test, expect }  = require('@playwright/test')
//const { hello, helloworld } = require('../demo/hello')
//import   { hello, helloworld } from '../demo/hello.js';


//console.log (hello());
//console.log (helloworld());


// write test steps in the test block
test('My first test',async ({page})  => {

    await page.goto('https://google.com1')
    await expect(page).toHaveTitle('Google')


})

