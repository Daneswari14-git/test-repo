// Code Reusability 
// Easy Maintenance
// Separation of responsibilities
// Readable test cases
// 

import {Page, Locator} from '@playwright/test'
import { BasePage } from './BasePage';

export class CartPage extends BasePage{

    // page: Page;
    backpack : Locator;
    checkoutButton: Locator;

    constructor(page: Page){

        super(page);
        // this.page = page;

        this.backpack = page.getByText('Sauce Labs Backpack', { exact: true})

        this.checkoutButton = page.locator('#checkout')

    }

    async clickCheckout(){
        await this.checkoutButton.click()
    }

}

