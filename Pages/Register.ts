import { Page } from "@playwright/test";
export default class RegisterPage{
    constructor(public page : Page){

    }

    async enterFirstName(FirstName : string){
        console.log("siva");
        await this.page.locator("#input-firstname").fill(FirstName);
    }
    async enterLastName(LastName : string){
        await this.page.locator("#input-lastname").fill(LastName);
    }
    async enterEmail(Email : string){
        await this.page.locator("#input-email").fill(Email);
    }
    async password(password : string ){
        await this.page.locator("#input-password").fill(password);
    }
    async isSubscribeChecked(){
        return await this.page.locator("#input-newsletter").isChecked();
    }
    async clickCondition() {
        await this.page.click("input[name = 'agree']");

    }
    async ContinueR(){
        await this.page.click("button[class = 'btn btn-primary']");
    }
    
    AccountCreatedMessage(){
        return this.page.locator("//h1[text() = ' Your Account Has Been Created!']");
    }



}