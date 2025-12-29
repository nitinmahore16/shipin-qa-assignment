import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async verifyCart() {
    await this.page.waitForSelector('#cart_info_table');
  }
}
