import { Page } from "@playwright/test";
export default class HomePage{
    constructor(public page : Page){

    }
    async ShopbyCat() {
        await this.page.getByText('Shop by Category').hover();
    }
    async cameras(){
        await this.page.locator('//a[text() = " Cameras"]').click();
    }
    async Clicktobuy(){
        await this.page.locator('//a[text() = "HTC Touch HD"]').click();
    }
    async Addtocart(){
        await this.page.locator("#button-cart").click();
    }
    async ToCheckCart(){
        await this.page.locator("//a[@title='Shopping Cart']").click();
    }
    CheckCart(){
        return this.page.locator("//a[text()='HTC Touch HD']");
    }

}