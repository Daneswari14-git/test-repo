import {test, expect} from '@playwright/test'

//test case1 - page load validation
test ('test cases execution', async({page})=> {


    //navigating to sdetqa url
    await page.goto('https://sdetqa.vercel.app/autoplay');
    //validation of Autoplay text
    await expect (page.getByText('AutoPlay')).toBeVisible()
})

//test case 2. input fields validation

test ('page load validation', async ({page})=>{

 await page.goto('https://sdetqa.vercel.app/autoplay');
    //validation of Autoplay text
    await expect (page.getByText('AutoPlay')).toBeVisible()

    const fullname = page.getByLabel('Full name')
    const email = page.getByLabel('Email')
    const phone = page.getByLabel('Phone')
    const address = page.getByLabel('Address')

    //fullname field should be visible and enabled
   await expect (fullname).toBeVisible();
   await expect (fullname).toBeEnabled();


    //verify maxlength attribute and it should be 15

 await   expect (fullname).toHaveAttribute('maxlength','15')

    //Enter and verify fullname value
    await fullname.fill('John Canedy')
    await expect (fullname).toHaveValue("John Canedy")

    //email field should be visible and accept a value
     await expect (email).toBeVisible();
     await email.fill('tester@example.com')
    await expect (email).toHaveValue('tester@example.com')

    //phone filed should be visible and accpett a value
     await expect (phone).toBeVisible();
     await phone.fill('+91 1234567809');

    //address field should be visible and multi line address accept
     await expect (address).toBeVisible();
     await address.fill('123 lane \n Near More supper Market \n New Delhi \n India');

})

//test case 3. Radio Button validation

test ('Test case 3. Radio Button Validation', async ({page})=>{

     await page.goto('https://sdetqa.vercel.app/autoplay');

    const maleRadioButton = page.getByRole('radio', {name: 'Male', exact: true})
    const femaleRadioButton = page.getByRole('radio', {name: 'Female', exact: true});

    
    //locate both female and male button visibility
   await expect (maleRadioButton).toBeVisible();
   await expect (femaleRadioButton).toBeVisible();  

    
    //select female radio button checked and verify
    await  femaleRadioButton.check();
      await  expect (femaleRadioButton).toBeChecked();  
      await  expect (maleRadioButton).not.toBeChecked();  

 })

 
 //test case 4. Check Boxes validation

test.only ('Test case 4. Check Boxes validation', async ({page})=>{

     await page.goto('https://sdetqa.vercel.app/autoplay'); 

     
     //i. select Sunday 
    const sundayCheckbox = page.getByLabel('Sun')
  await sundayCheckbox.setChecked(true)
     await expect (sundayCheckbox).toBeChecked() 
     
   //  output:Sun checkbox is enabled
    
     //ii. select all checkboxes from Mon to Sun

     const allDays = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']



     for(const day of allDays)
     {
        const checkBox = page.getByLabel(day);
        await checkBox.setChecked(true)
      //   await checkBox.check();
        await expect (checkBox).toBeChecked()

     }

     //output: all checkboxes will get enabled

     //iii. uncheck Fri, Sat, Sun and Verify


      for(const i of ['Fri','Sat','Sun'])
     {
        const checkBox = page.getByLabel(i);
        await checkBox.uncheck();
        await expect (checkBox).not.toBeChecked();

     }
      //output: Fri, sat, sun checkboxes will get unchecked

     //iv. toggle all check boxes means if checked ->unchecked, if unchecked-> checked
     for(const day of allDays)
     {
        const checkBox = page.getByLabel(day);
        if (await checkBox.isChecked())
        {
          await checkBox.uncheck()
        await expect (checkBox).not.toBeChecked()

        }else{
        await checkBox.check()
        await expect (checkBox).toBeChecked()

     } 
     //outpiut: we will get Fri, sat and sun -- checked
     // and mon, tue, wed, thr - unchecked  

    }

    
      //v.  select checkboxes using indexes 1,3,6-> tue, thu and sun only these boxes should be checked
      
     const indexes =[1,3,6];
     

     for(const i of indexes)
     {
        //const checkBox = page.getByLabel(indexes); //wrong declaration of locator
        const checkBox=page.locator('input[type="checkbox"]').nth(i)
        await checkBox.check()
   
        await expect (checkBox).toBeChecked();

     }
    
    

     //vi. select selectbox with label Fri

    const fridayCheckbox = page.getByLabel('Fri')
  await fridayCheckbox.uncheck()
     await expect (fridayCheckbox).not.toBeChecked()


     
   })

   
     //test case - 5: submit button validation
    test ('Test case 5: submit button validation', async ({page})=>{

     await page.goto('https://sdetqa.vercel.app/autoplay'); 
 
    const submitButton = page.getByRole('button', {name:' Submit'}).first()
     //visibility
     await expect (submitButton).toBeVisible();


     //vii. click on submit button
     await  (submitButton).click();

     //verify submit button is enabled or clickable
    await expect (submitButton).toBeEnabled(); 
    })
 
//test case - 6: few additional testcases
    test ('Test case 6: leave all fields empty and click submit', async ({page})=>{
 //leave all fields empty and click submit
      await page.goto('https://sdetqa.vercel.app/autoplay'); 
      
      const fullName = await page.getByLabel('Full name').fill('');
      const email = await page.getByLabel('Email').fill('');
      const phone = await page.getByLabel('Phone').fill('');
      const address = await page.getByLabel('Address').fill('');
       const submitButton = page.getByRole('button', {name:' Submit'}).first()
       const errorMessage = page.locator('#formErrors')
       
       await  (submitButton).click();
       await expect (errorMessage).toBeVisible();
       await expect (errorMessage).toContainText('Please fix the following:')

    })
   
 //Invalid email validation -> error should be shown
 test ('Test case 7: Invalid email validation', async ({page})=>{

      await page.goto('https://sdetqa.vercel.app/autoplay'); 
      
      const fullName = await page.getByLabel('Full name').fill('Babu');
      const email = await page.getByLabel('Email').fill('');
      const phone = await page.getByLabel('Phone').fill('1234567892');
      const address = await page.getByLabel('Address').fill('123 xyz lane \nNew Delhi \n India');
       const maleRadioButton = page.getByRole('radio', {name: 'Male', exact: true});
    const femaleRadioButton = page.getByRole('radio', {name: 'Female', exact: true});
    await maleRadioButton.check()
    const monCheckBox = page.getByRole('checkbox', {name: 'Mon', exact: true});
    await monCheckBox.click();
       const submitButton = page.getByRole('button', {name:' Submit'}).first()
       const errorMessage = page.locator('#formErrors')
       
       await  (submitButton).click();
       await expect (errorMessage).toBeVisible();
       await expect (errorMessage).toContainText(/Email is required./)

    })


 //enter morethan 15 chars to fullname field and input should be restricted
  test ('Test case 8: enter morethan 15 chars to fullname field', async ({page})=>{

      await page.goto('https://sdetqa.vercel.app/autoplay'); 
      
      const fullName = await page.getByLabel('Full name').fill('BabuIsMyPointOfContact');
      const email = await page.getByLabel('Email').fill('abc@mail.com');
      const phone = await page.getByLabel('Phone').fill('1234567892');
      const address = await page.getByLabel('Address').fill('123 xyz lane \nNew Delhi \n India');
       const maleRadioButton = page.getByRole('radio', {name: 'Male', exact: true});
    const femaleRadioButton = page.getByRole('radio', {name: 'Female', exact: true});
    await maleRadioButton.check()
    const monCheckBox = page.getByRole('checkbox', {name: 'Mon', exact: true});
    await monCheckBox.click();
       const submitButton = page.getByRole('button', {name:' Submit'}).first()
       const errorMessage = page.locator('#formErrors')
       
       await  (submitButton).click();
     

    })

 //enter alphabets in phone field
 test ('Test case 9 - phpne field with aphabets', async ({page})=>{

      await page.goto('https://sdetqa.vercel.app/autoplay'); 
      
      const fullName = await page.getByLabel('Full name').fill('BabuIs');
      const email = await page.getByLabel('Email').fill('abc@mail.com');
      const phone = await page.getByLabel('Phone').fill('123456avcd7892');
      const address = await page.getByLabel('Address').fill('123 xyz lane \nNew Delhi \n India');
       const maleRadioButton = page.getByRole('radio', {name: 'Male', exact: true});
    const femaleRadioButton = page.getByRole('radio', {name: 'Female', exact: true});
    await maleRadioButton.check()
    const monCheckBox = page.getByRole('checkbox', {name: 'Mon', exact: true});
    await monCheckBox.click();
       const submitButton = page.getByRole('button', {name:' Submit'}).first()
       const errorMessage = page.locator('#formErrors')
       
       await  (submitButton).click();
     

    })

    
    


   
