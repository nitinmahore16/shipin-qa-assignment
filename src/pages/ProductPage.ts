import { Page } from '@playwright/test';

export class ProductPage {
  constructor(private page: Page) {}

  async addFirstProductToCart() {
    await this.page.hover('.features_items .product-image-wrapper');
    await this.page.click('text=Add to cart');
    await this.page.click('text=Continue Shopping');
  }

  async goToCart() {
    await this.page.click('a[href="/view_cart"]');
  }
}
