import { test, expect } from '@playwright/test'

import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

// page - playwright fixture provided by the test runner

test('Test Case 1 - End to End automation of SauceDemo application', async ({page})=>{

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.navigate('https://www.saucedemo.com/')

    await loginPage.takeScreenshot('login')

    await loginPage.login('standard_user','secret_sauce');

    const title = await productsPage.getTitle();

    console.log('title:', title)

    await productsPage.addBackpackToCart()

    await productsPage.takeScreenshot('products')

    await productsPage.openCart();

    await cartPage.takeScreenshot('cart');

    await cartPage.clickCheckout();

    await checkoutPage.takeScreenshot('checkout');

})

//**********************8 */

test('Test Case 2 - Invalid UserName', async({page})=>{
  const loginPage = new LoginPage(page);
    

  await loginPage.navigate('https://www.saucedemo.com/')
   await loginPage.login('sauce','secret_sauce');
  await expect (page.getByTestId('error')).toBeVisible();
  await expect (loginPage.errorMessage).toHaveText(/Username and password do not match/);
  

})

//***************************** */

test ('Test Case 3 - Add the product to cart', async({page})=>{

   const loginPage = new LoginPage(page);
   const productsPage = new ProductsPage(page);
   const checkoutPage = new CheckoutPage(page);

    await loginPage.navigate('https://www.saucedemo.com/')
    await loginPage.login('standard_user','secret_sauce');
   await productsPage.addBackpackToCart();
   await expect (productsPage.cartBadge).toHaveText('2');
})

//*************************** */
test ('Test Case 4 - checkOut Page', async({page})=>{

   const loginPage = new LoginPage(page);
   const productsPage = new ProductsPage(page);
   const cartPage = new CartPage(page);
   const checkoutPage = new CheckoutPage(page);

   await loginPage.navigate('https://www.saucedemo.com/')
    await loginPage.login('standard_user','secret_sauce');
   await productsPage.addBackpackToCart();
   await expect (productsPage.cartBadge).toHaveText('2');
   
   await productsPage.openCart();

   await cartPage.clickCheckout();


   await checkoutPage.enterCheckOutInformation(
      'Mourya',
      'K',
      '534235'
   );

console.log('this program for Page Object Model with OOps')
console.log('this program for Page Object Model with OOps')

})