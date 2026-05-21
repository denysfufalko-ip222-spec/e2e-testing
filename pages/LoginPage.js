const { expect } = require('@playwright/test');

class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.domain = 'the-internet.herokuapp.com';
    
    // Опис локаторів (елементів сторінки)
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('button[type="submit"]');
    this.flashMessage = page.locator('#flash');
  }

  // Метод відкриття сторінки
  async navigate() {
    await this.page.goto('https://' + this.domain + '/login');
  }

  // Метод заповнення та відправки форми авторизації
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // Метод валідації повідомлення про успішний вхід
  async verifySuccessMessage() {
    await expect(this.flashMessage).toBeVisible();
    await expect(this.flashMessage).toContainText('You logged into a secure area!');
  }
}

module.exports = { LoginPage };