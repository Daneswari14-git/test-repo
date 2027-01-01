 
 import {test, expect} from '@playwright/test'

 const pageUrl = 'https://sdetqa.vercel.app/autoplay'

 //test case 1. page loading and validation of page
 test ('Handling Dropdowns - TC 1. page loading', async({page})=>{

    await page.goto(pageUrl);
    await expect (page.getByText('AutoPlay')).toBeVisible();

 })

 test('single select dropdown', async({page})=>{
  
  await page.goto(pageUrl);
    //locate the dropdown
  const countrySelect = page.locator("select[id='country']")
 // const countrySelect = await page.getByLabel('Country').click();
 // await expect (countrySelect).toBeVisible();

  //default selction should be India
  await expect (countrySelect).toHaveValue('india');

  //1st way to select dropdown by using "select by visable label"

  await countrySelect.selectOption({label:'USA'});
  //or
 // await countrySelect.selectOption('Germany'); //working fine

  //2nd way to select dropdown by using select by value attribute
  await countrySelect.selectOption({value:'uk'});

  //3rd way to select dropdown by using slect by index
  await countrySelect.selectOption({index:3});

  //select by a combination of value and label
  await countrySelect.selectOption({value:'france', label:'France'});

  //valdiations dropdown options count
 //approach1
 const options = countrySelect.locator('option')
 await expect(options).toHaveCount(5)
 //approach 2
const multiple_options = page.locator('#country option')
 await expect(multiple_options).toHaveCount(5) 

 //approach3 -- not working
// const drpCount = page.locator('#country option').count();
//  expect(drpCount).toBe(5);


 //validate options contains Germany
 const optionTexts = await options.allTextContents();
 expect(optionTexts).toContain("Germany");

 //printing option texts
 for (const i of optionTexts){
    console.log(i);
 }


 })