import {test,expect} from '@playwright/test'
import { userLogin } from '../Pages/Login'
import { userLoginData } from '../Utils/UserLogin'
let userLoginobj
//let userLoginDataobj
test.beforeEach('LoginPage',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
})
test ('User Login',async({page})=>{
    userLoginobj=new userLogin(page)
    //userLoginDataobj=new userLoginData()
    await userLoginobj.funuserLogin(userLoginData.username,userLoginData.password)

})



