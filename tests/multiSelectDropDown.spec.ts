import {test, expect} from '@playwright/test'

 const pageUrl = 'https://sdetqa.vercel.app/autoplay';
 

 //test case 1. page loading and validation of page
 test ('Multiselect Dropdowns - TC 1. page loading', async({page})=>{

    await page.goto(pageUrl);
    await expect (page.getByText('AutoPlay')).toBeVisible();

 })

 test ('TC - 2. multi select dropdown', async({page})=>{

    //loading the page
     await page.goto(pageUrl);
   //locating the multi-select dropdown 
     const colorSelect = page.locator("select[id='colors']")
     await expect (colorSelect).toBeVisible();
     //the initial selected value should include blue as the first selected option
     await expect (colorSelect).toHaveValue('blue')
     console.log('blue color is validated successfull for multi slect dropdown')

     //select multiple options by using labels - this is preferable
       await colorSelect.selectOption([{label:'Red'}, {label:'Green'},{label:'Yellow'}]);

     //select mutliple options by using values
     await colorSelect.selectOption([{value:'red'}, {value:'green'},{value:'yellow'}]);

     //select multiple options by using index
     await colorSelect.selectOption([{index:0}, {index:2},{index:3}]);

      })
    test ('TC - 3. sorted dropdown validation - fruit list', async({page})=>{
     //loading the page
     await page.goto(pageUrl);
   //locating the multi-select dropdown 
    const fruitSelect = page.locator("select[id='sorted']")
     await expect (fruitSelect).toBeVisible();
        const optionText = await fruitSelect.allTextContents();

        console.log('options in the dropdown:', optionText);
         
        //original copy
        const originalArray = optionText;
        console.log('original array before sorting:', originalArray);

        //sorting options list

        const sortedList = [...optionText].sort();

        console.log('original array list:', originalArray)
        console.log('after sorting list:', sortedList);

         expect (originalArray).toEqual(sortedList);

    })
