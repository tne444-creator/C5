import { test, expect } from '@playwright/test';

test.describe('Калькулятор в браузере', () => {
  let display;

  test.beforeEach(async ({ page }) => {
    await page.goto('/calculator.html');
    display = page.locator('#display');
  });

  async function clickDigit(page, digit) {
    await page.getByRole('button', { name: String(digit), exact: true }).click();
  }

  async function clickOperator(page, operator) {
    await page.getByRole('button', { name: operator, exact: true }).click();
  }

  test('показывает 0 при загрузке страницы', async () => {
    await expect(display).toHaveText('0');
  });

  test('отображает введённые цифры на дисплее', async ({ page }) => {
    await clickDigit(page, 4);
    await clickDigit(page, 5);
    await clickDigit(page, 6);

    await expect(display).toHaveText('456');
  });

  test('заменяет начальный 0 при вводе первой цифры', async ({ page }) => {
    await clickDigit(page, 7);

    await expect(display).toHaveText('7');
  });

  test('складывает два числа и показывает результат', async ({ page }) => {
    await clickDigit(page, 1);
    await clickDigit(page, 2);
    await clickOperator(page, '+');
    await clickDigit(page, 8);
    await page.getByRole('button', { name: '=', exact: true }).click();

    await expect(display).toHaveText('20');
  });

  test('вычитает числа и показывает результат', async ({ page }) => {
    await clickDigit(page, 1);
    await clickDigit(page, 0);
    await clickOperator(page, '-');
    await clickDigit(page, 3);
    await page.getByRole('button', { name: '=', exact: true }).click();

    await expect(display).toHaveText('7');
  });

  test('умножает числа и показывает результат', async ({ page }) => {
    await clickDigit(page, 6);
    await clickOperator(page, '×');
    await clickDigit(page, 7);
    await page.getByRole('button', { name: '=', exact: true }).click();

    await expect(display).toHaveText('42');
  });

  test('делит числа и показывает результат', async ({ page }) => {
    await clickDigit(page, 1);
    await clickDigit(page, 5);
    await clickOperator(page, '/');
    await clickDigit(page, 3);
    await page.getByRole('button', { name: '=', exact: true }).click();

    await expect(display).toHaveText('5');
  });

  test('показывает ошибку при делении на ноль', async ({ page }) => {
    await clickDigit(page, 5);
    await clickOperator(page, '/');
    await clickDigit(page, 0);
    await page.getByRole('button', { name: '=', exact: true }).click();

    await expect(display).toHaveText('Ошибка');
  });

  test('сбрасывает дисплей кнопкой C', async ({ page }) => {
    await clickDigit(page, 9);
    await clickDigit(page, 9);
    await page.getByRole('button', { name: 'C', exact: true }).click();

    await expect(display).toHaveText('0');
  });

  test('поддерживает ввод десятичной точки', async ({ page }) => {
    await clickDigit(page, 3);
    await page.getByRole('button', { name: '.', exact: true }).click();
    await clickDigit(page, 1);
    await clickDigit(page, 4);

    await expect(display).toHaveText('3.14');
  });
});
