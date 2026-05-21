const { expect } = require('@playwright/test');

class AddRemovePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.domain = 'the-internet.herokuapp.com';
    
    // Опис локаторів
    this.addElementButton = page.locator('button:has-text("Add Element")');
    this.deleteButtons = page.locator('button.added-manually');
  }

  // Метод відкриття сторінки
  async navigate() {
    await this.page.goto('https://' + this.domain + '/add_remove_elements/');
  }

  // Метод натискання кнопки додавання елемента
  async addElement() {
    await this.addElementButton.click();
  }

  // Метод видалення першого динамічного елемента
  async deleteFirstElement() {
    await this.deleteButtons.first().click();
  }

  // Метод перевірки кількості активних кнопок видалення
  async verifyButtonsCount(expectedCount) {
    await expect(this.deleteButtons).toHaveCount(expectedCount);
  }
}

module.exports = { AddRemovePage };
