import {chromium,test} from "@playwright/test";

test("Login test demo", async ({page}) => {
    await page.goto("https://ecommerce-playground.lambdatest.io/");

})