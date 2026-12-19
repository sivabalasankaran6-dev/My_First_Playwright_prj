import { expect, test } from "../Base/pomFixture";
//import RegisterPage from "../Pages/Register";
//import LoginPage from "../Pages/Login";
//import HomePage from "../Pages/HomePage";

test("Register test_01", async({ page, baseURL, registerPage }) =>{
    //const register = new RegisterPage(page);
    await page.goto(`${baseURL}route=account/register`);
    await registerPage.enterFirstName("sivabala");
    await registerPage.enterLastName("c");
    await registerPage.enterEmail("sivabalanc66@gmail.com");
    await registerPage.password("Sivabalan@106");
    await registerPage.isSubscribeChecked();
    await registerPage.clickCondition();
    await registerPage.ContinueR();
   await expect(registerPage.AccountCreatedMessage()).toBeVisible();

})
test("Login test_02", async({ page, baseURL, loginpage,homepage }) =>{
    //const Home = new HomePage(page);
    //const Login = new LoginPage(page);
    await page.goto(`${baseURL}route=account/login`);
    await loginpage.enterEmail("sivabalanc066@gmail.com");
    await loginpage.enterPassword("Sivabalan@106");
    await loginpage.ClickLogin();
    await expect(loginpage.getMyAccountHeading()).toBeVisible();
    await page.waitForTimeout(3000);
    await homepage.ShopbyCat();
    await homepage.cameras();
    await homepage.Clicktobuy();
    await homepage.Addtocart();
    await homepage.ToCheckCart();
    await page.waitForTimeout(3000);
    await expect(homepage.CheckCart()).toBeVisible();

})


