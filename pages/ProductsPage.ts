import {Page, Locator} from '@playwright/test'
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage{

    // page: Page;
    backpackButton : Locator;
    cartLink: Locator;
    cartBadge:Locator;
    addToCartButton:Locator;
    bikeLightButton:Locator;
    backToProducts:Locator

    constructor(page: Page){

        // this.page = page;
        super(page)

        this.backpackButton = page.getByText('Sauce Labs Backpack')
        this.addToCartButton = page.locator('#add-to-cart')
        this.backToProducts = page.getByText('Back to products')
       this.bikeLightButton = page.locator('.inventory_item_name').nth(1)
          this.addToCartButton = page.locator('#add-to-cart')
        this.cartLink = page.locator('.shopping_cart_link')
        this.cartBadge = page.getByTestId('shopping-cart-badge')

    }

    async addBackpackToCart(){
        await this.backpackButton.click()
        await this.addToCartButton.click()
        await this.backToProducts.click();
        await this.bikeLightButton.click();
         await this.addToCartButton.click()

        
    }

    async openCart(){
        await this.cartLink.click()
    }



}