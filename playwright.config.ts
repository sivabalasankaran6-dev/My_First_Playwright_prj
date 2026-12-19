import { PlaywrightTestConfig } from "@playwright/test";

const config : PlaywrightTestConfig = {
  testMatch : ["pomtest/addToCart.test.ts"],
  use : {
    baseURL : "https://ecommerce-playground.lambdatest.io/index.php?",
    headless : false,
    screenshot : "only-on-failure",
  },
  retries : 0,
  reporter : "html",
  
}
export default config;