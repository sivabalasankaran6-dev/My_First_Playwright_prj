import { Page } from "@playwright/test";

export default class LoginPage{
    constructor(public page : Page){}
    async enterEmail(emailaddress : string){
        await this.page.locator("#input-email").fill(emailaddress);
    }
    async enterPassword(Password : string){
        await this.page.locator("#input-password").fill(Password);
    }
    async ClickLogin(){
        await this.page.locator("//button[text()='Login']").click();
    }
    getMyAccountHeading(){
        return this.page.getByRole('heading',{name : 'My Account'});
    }

}