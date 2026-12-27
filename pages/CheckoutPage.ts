import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CheckoutPage extends BasePage{

    firstName:Locator;
    lastName:Locator;
    postalCode:Locator;
    continueBtn:Locator;

    constructor(page: Page){
        super(page)
        this.firstName = page.locator('#first-name')
         this.lastName = page.locator('#last-name')
          this.postalCode = page.locator('#postal-code')
           this.continueBtn = page.locator('#continue')

    }
   async enterCheckOutInformation(first:string, last:string, postal:string){
       await this.firstName.fill('first');
       await this.lastName.fill('last');
       await this.postalCode.fill('postal');
       await this.continueBtn.click();
       
   }



}