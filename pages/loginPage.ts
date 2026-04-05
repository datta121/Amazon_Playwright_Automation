import { Page } from '@playwright/test';
import { Helper } from '../utils/Helper';

export class LoginPage {
 constructor(private page: Page) {}
 async goToAmazon() {
   await this.page.goto('https://www.amazon.in/');
 }
 async clickSignIn() {
   await this.page.click('#nav-link-accountList');
 }
 async login(email: string, password: string) {
 await Helper.type(this.page.locator('#ap_email_login'), email);
 await Helper.click(this.page.locator('#continue'));
 await Helper.type(this.page.locator('#ap_password'), password);
 await Helper.click(this.page.locator('#signInSubmit'));
}
}