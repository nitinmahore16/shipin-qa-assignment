import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test('E2E add item to cart flow', async ({ page }) => {
  const home = new HomePage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);

  await home.goto();
  await home.search('dress');
  await product.addFirstProductToCart();
  await product.goToCart();
  await cart.verifyCart();

  await expect(page.locator('#cart_info_table')).toBeVisible();
});
