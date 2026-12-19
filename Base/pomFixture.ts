import {test as baseTest} from "@playwright/test";
import RegisterPage from "../Pages/Register";
import LoginPage from "../Pages/Login";
import HomePage from "../Pages/HomePage";

type pages = {
    registerPage : RegisterPage;
    loginpage : LoginPage;
    homepage : HomePage;

}

const testpages = baseTest.extend<pages>({
    registerPage : async({page}, use) =>{
        await use(new RegisterPage(page));

    },
     loginpage : async({page}, use) =>{
        await use(new LoginPage(page));

    },
    homepage  : async({page}, use) =>{
        await use(new HomePage(page));

    }

})
export const test = testpages;
export const expect = testpages.expect;

