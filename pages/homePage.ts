import { Page } from '@playwright/test';
import { Helper } from '../utils/Helper';
export class HomePage {
 constructor(private page: Page) {}
async searchProduct(product: string) {
 await Helper.type(this.page.locator('#twotabsearchtextbox'), product);
 await Helper.click(this.page.locator('#nav-search-submit-button'));
}
}