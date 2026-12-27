import {Page, Locator} from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage{

    // page: Page;
    private username : Locator;
    password : Locator;
    loginButton : Locator;
    errorMessage: Locator;
    title: Locator;


    constructor(page: Page){

        // this.page = page;
        super(page);
        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login-button')
        this.errorMessage = page.getByTestId('error')
        this.title = page.locator('.title');


    }

    // async navigate(){
    //     await this.page.goto('https://www.saucedemo.com/')
    // }

    async login(username: string, password: string){
        // async login(){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async getErrorMessage(){
        return await this.errorMessage.innerText()
    }

    async verifyTitle(){
        return await this.title.innerText()
    }
}


