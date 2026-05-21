const { test, expect } = require('@playwright/test');

test.describe('E2E системні тести для The Internet Herokuapp (Варіант 12)', () => {

  // --- Тест-кейс 1: Авторизація через форму введення ---
  test('1. Успішне заповнення форми та авторизація', async ({ page }) => {
    // Безпечне злиття тексту, щоб уникнути пошкодження адреси в редакторах
    const domain = 'the-internet.herokuapp.com';
    await page.goto('https://' + domain + '/login');

    // 2. Заповнюємо поля логіна та пароля стандартними тестовими даними сайту
    await page.fill('#username', 'tomsmith');
    await page.fill('#password', 'SuperSecretPassword!');

    // 3. Натискаємо кнопку відправки форми (Login)
    await page.click('button[type="submit"]');

    // 4. Очікуємо появу повідомлення про успішний вхід
    const flashMessage = page.locator('#flash');
    await expect(flashMessage).toBeVisible();
    await expect(flashMessage).toContainText('You logged into a secure area!');
  });

  // --- Тест-кейс 2: Взаємодія з динамічними кнопками ---
  test('2. Динамічне додавання та видалення кнопок на сторінці', async ({ page }) => {
    // Безпечне злиття тексту, щоб уникнути пошкодження адреси в редакторах
    const domain = 'the-internet.herokuapp.com';
    await page.goto('https://' + domain + '/add_remove_elements/');

    // 2. Отримуємо кнопку додавання елемента
    const addElementBtn = page.locator('button:has-text("Add Element")');
    await expect(addElementBtn).toBeVisible();

    // 3. Натискаємо кнопку тричі для динамічного додавання елементів
    await addElementBtn.click();
    await addElementBtn.click();
    await addElementBtn.click();

    // 4. Перевіряємо, що з'явилося рівно 3 кнопки видалення (клас delete)
    const deleteButtons = page.locator('button.added-manually');
    await expect(deleteButtons).toHaveCount(3);

    // 5. Видаляємо одну кнопку та перевіряємо, що залишилося дві
    await deleteButtons.first().click();
    await expect(deleteButtons).toHaveCount(2);
  });

});