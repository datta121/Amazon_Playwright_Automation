import { Page, Locator } from '@playwright/test';

export class Helper {

  // Wait for element to be visible

  static async waitForElement(locator: Locator) {

    await locator.waitFor({ state: 'visible', timeout: 10000 });

  }

  // Safe click

  static async click(locator: Locator) {

    await this.waitForElement(locator);

    await locator.click();

  }

  // Safe fill

  static async type(locator: Locator, value: string) {

    await this.waitForElement(locator);

    await locator.fill(value);

  }

  // Convert price string to number

  static parsePrice(priceText: string): number {

    return parseInt(priceText.replace(/[^0-9]/g, ''));

  }

  // Hard wait (avoid if possible)

  static async wait(page: Page, time: number) {

    await page.waitForTimeout(time);

  }

  // Logging

  static log(message: string) {

    console.log(` ${message}`);

  }

}
 