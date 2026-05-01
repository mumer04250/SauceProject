import {test,expect } from '@playwright/test'
export class userLogin{
    /** @param {import('@playwright/test').Page} page */
    constructor(page)
    {
        this.page=page
        this.txtUsername=this.page.getByPlaceholder('Username')
        this.txtPassword=this.page.getByPlaceholder('Password')
        this.btnLogin=this.page.getByRole('button',{name:'Login'})
    }
    async funuserLogin(username,password)
    {
        await this.txtUsername.fill(username)
        await this.txtPassword.fill(password)
        await this.btnLogin.click()
    }
}