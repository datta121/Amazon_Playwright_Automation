import { Page } from '@playwright/test';
import { Helper } from '../utils/Helper';

export class SearchPage {

  constructor(private page: Page) {}

  async getAllProducts() {

    return await this.page.$$('div[data-component-type="s-search-result"]');

  }

  async getProductData() {

    const items = await this.getAllProducts();

    let products: { name: string; price: number; element: any }[] = [];

    for (let item of items) {

      try {

        const name = await item.$eval('h2 span', el => el.textContent?.trim() || '');

        const priceText = await item.$eval('.a-price-whole', el => el.textContent || '');

        const price = Helper.parsePrice(priceText);

        if (name && price) {

          products.push({ name, price, element: item });

        }

      } catch (e) {

        continue;

      }

    }

    return products;

  }

  async getMinMaxProducts() {

    const products = await this.getProductData();

    const sorted = products.sort((a, b) => a.price - b.price);

    return {

      lowest: sorted[0],

      highest: sorted[sorted.length - 1],

    };

  }

 async openProductInNewTab(product: any) {
   await product.element.click();
   await this.page.waitForLoadState('load');
   return this.page;
}

  async getAboutThisItem(page: Page) {

    try {

      const bullets = await page.$$eval(

        '#feature-bullets li',

        els => els.map(e => e.textContent?.trim())

      );

      return bullets;

    } catch {

      return [];

    }

  }

}
 