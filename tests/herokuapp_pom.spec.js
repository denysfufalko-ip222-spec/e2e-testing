const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { AddRemovePage } = require('../pages/AddRemovePage');

test.describe('E2E автотести за шаблоном Page Object Model (Варіант 12)', () => {

  // --- Тест-кейс 1: Авторизація через LoginPage ---
  test('1. Успішна авторизація користувача (POM)', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Використання методів Page Object
    await loginPage.navigate();
    await loginPage.login('tomsmith', 'SuperSecretPassword!');
    await loginPage.verifySuccessMessage();
  });

  // --- Тест-кейс 2: Додавання та видалення кнопок через AddRemovePage ---
  test('2. Динамічне керування кнопками на сторінці (POM)', async ({ page }) => {
    const addRemovePage = new AddRemovePage(page);

    await addRemovePage.navigate();
    
    // Додаємо 3 елементи
    await addRemovePage.addElement();
    await addRemovePage.addElement();
    await addRemovePage.addElement();
    await addRemovePage.verifyButtonsCount(3);

    // Видаляємо один та перевіряємо залишок
    await addRemovePage.deleteFirstElement();
    await addRemovePage.verifyButtonsCount(2);
  });

});