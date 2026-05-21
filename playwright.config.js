module.exports = {
  reporter: [
    ['html'], // Стандартний репортер Playwright
    ['allure-playwright'] // Репортер Allure
  ],
  use: {
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  }
};