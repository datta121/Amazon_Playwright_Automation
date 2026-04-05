import { test } from '@playwright/test';

import { Helper } from '../utils/Helper';

import { LoginPage } from '../pages/LoginPage';

import { HomePage } from '../pages/HomePage';

import { SearchPage } from '../pages/SearchPage';



test('Amazon End-to-End Automation', async ({ page }) => {

  const login = new LoginPage(page);

  const home = new HomePage(page);

  const search = new SearchPage(page);

  // Step 1: Login

  await login.goToAmazon();

  await login.clickSignIn();

  await login.login('dattabandgar23@gmail.com', 'Datta@2501'); // replace

  // Step 2: Search Mobile

  await home.searchProduct('iPhone');

  await page.waitForTimeout(3000);

  await page.screenshot({ path: 'screenshots/search.png', fullPage:true });

  // Step 3: Get Lowest & Highest

  const { lowest, highest } = await search.getMinMaxProducts();

  Helper.log(`Lowest Product: ${lowest.name} - ${lowest.price}`);

  Helper.log(`Highest Product: ${highest.name} - ${highest.price}`);
 

  // Step 4: Open Lowest Product

  const lowPage = await search.openProductInNewTab(lowest);

  const lowDetails = await search.getAboutThisItem(lowPage);

  await lowPage.screenshot({ path: 'screenshots/lowest-.product.png', fullPage:true });

  

  console.log('Lowest Product About:', lowDetails);


  // Step 5: Open Highest Product

  const highPage = await search.openProductInNewTab(highest);

  const highDetails = await search.getAboutThisItem(highPage);

  await highPage.screenshot({ path: 'screenshots/highest-product.png', fullPage:true });

  console.log('Highest Product About:', highDetails);

});
 