import {test, expect} from '@playwright/test'

 const pageUrl = 'https://www.bstackdemo.com/'


 test ('assingment on Handling Dropdowns', async({page})=>{

    //step1 - navigate to the url and loading successfully
    await page.goto(pageUrl);
    expect(page.getByText('BrowserStack', {exact: true}));
    await expect(page.getByText('BrowserStack')).toBeVisible();

    //step 2 - ineract with Order by dropdown
      //i. locate the Order by dropdown
      const dropDownLocator = await page.locator('select').selectOption({value: 'lowestprice'});
      
      //listing the all product names and printing the names
    
      const productNames =  page.locator('.shelf-item__title');
      const productNamesList = await productNames.allTextContents();
      console.log(productNamesList);
      const namesListCount = await productNames.count();
        console.log('namesListCount:', namesListCount);
       


     //listing the all product price and printing the prices
      console.log('********************************');
     const productPrices =  page.locator('.shelf-item__price');
      const productPriceList = await productPrices.allTextContents();
      console.log(productPriceList);
      const priceListCount =  await productPrices.count();
        console.log('priceListCount:', priceListCount);
      
        console.log('********************************'); 

    //print product wise price and product title

    const products = page.locator('.shelf-item');
    const count = await products.count();
    console.log('Total products count is:', count); 

    for(let i=0; i<count; i++){
        const product = products.nth(i);
        const price = await product.locator('.shelf-item__price').innerText();
        const name = await product.locator('.shelf-item__title').innerText();

     console.log(`name: ${name} & price: ${price}`);
    }

    //print 1st and last productin the list
    console.log('********************************');
     
     console.log('first name of the product', productNamesList[0]);
     console.log('last name of the product', productNamesList[productNamesList.length - 1]); 
     console.log('********************************');
    
     //print 1st and last price the list
       console.log('first price of the product', productPriceList[0]);
       console.log('last price of the product', productPriceList[productPriceList.length - 1]);


 })