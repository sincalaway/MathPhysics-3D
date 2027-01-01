import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-decimal-times-decimal';
const title = '小数乘小数：百分位因数与面积格';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('小数乘小数可从首页进入，四种精度模式和百分位面积格联动', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-times-decimal$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('img', { name: /0\.24 × 0\.36 = 0\.0864.*864 个万分之一小格/ })).toBeVisible();
  const formula = page.getByRole('math', { name: /公式：x=/ });
  await expect(formula).toHaveAttribute('aria-busy', 'false');
  await expect(formula.locator('.katex-error')).toHaveCount(0);

  for (const width of [320, 390, 1265]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({ width: 390, height: 844 });

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(page.getByTestId('decimal-decimal-multiplication-stage')).toContainText('第 1 步');
  await progress.press('End');
  await expect(page.getByTestId('decimal-decimal-multiplication-stage')).toContainText('第 4 步');
  await expect(page.getByTestId('decimal-decimal-multiplication-calculation')).toContainText('24/100 × 36/100 = 864/10000 = 0.0864');
  await expect(page.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '864');
  await expect(page.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-total', '10000');

  await parameter(page, 'hundredthsA').fill('100');
  await parameter(page, 'hundredthsB').fill('100');
  await expect(page.getByRole('img', { name: /1\.00 × 1\.00 = 1\.0000/ })).toBeVisible();
  await expect(page.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '10000');
  await parameter(page, 'hundredthsA').fill('5');
  await parameter(page, 'hundredthsB').fill('20');
  await expect(page.getByRole('img', { name: /0\.05 × 0\.20 = 0\.0100/ })).toBeVisible();
  await expect(page.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-target', '100');
  await parameter(page, 'hundredthsA').fill('0');
  await expect(page.getByRole('img', { name: /0\.00 × 0\.20 = 0\.0000/ })).toBeVisible();
  await expect(page.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '0');

  await parameter(page, 'hundredthsA').fill('42');
  await parameter(page, 'hundredthsB').fill('36');
  await page.getByRole('button', { name: 'A 到十分位，B 到百分位' }).click();
  await expect(parameter(page, 'hundredthsA')).toHaveCount(0);
  await expect(parameter(page, 'tenthsA')).toHaveValue('6');
  await expect(parameter(page, 'hundredthsB')).toHaveValue('36');
  for (const width of [320, 390, 1265]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await parameter(page, 'hundredthsB').fill('40');
  await expect(page.getByRole('img', { name: /因数 A 输入 0\.6.*因数 B 为 0\.40，积为 0\.2400/ })).toBeVisible();
  await parameter(page, 'hundredthsB').fill('36');
  await expect(page.getByRole('img', { name: /因数 A 输入 0\.6，补零为 0\.60.*因数 B 为 0\.36，积为 0\.2160/ })).toBeVisible();
  await expect(page.getByTestId('decimal-decimal-multiplication-padding')).toContainText('0.6 = 0.60');
  await expect(page.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-target', '2160');
  await parameter(page, 'tenthsA').fill('7');
  await expect(page.getByRole('img', { name: /0\.7.*0\.36.*0\.2520/ })).toBeVisible();

  await page.getByRole('button', { name: 'A 到百分位，B 到十分位' }).click();
  await expect(parameter(page, 'hundredthsA')).toHaveValue('42');
  await expect(parameter(page, 'hundredthsB')).toHaveCount(0);
  await expect(parameter(page, 'tenthsB')).toHaveValue('3');
  await expect(page.getByRole('img', { name: /因数 B 输入 0\.3，补零为 0\.30，积为 0\.1260/ })).toBeVisible();
  for (const width of [320, 390, 1265]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.getByTestId('decimal-decimal-multiplication-padding')).toContainText('0.3 = 0.30');
  await expect(page.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-target', '1260');
  await parameter(page, 'tenthsB').fill('0');
  await expect(page.getByRole('img', { name: /因数 A 为 0\.42.*因数 B 输入 0\.0.*0\.0000/ })).toBeVisible();
  await parameter(page, 'tenthsB').fill('10');
  await expect(page.getByRole('img', { name: /因数 A 为 0\.42.*因数 B 输入 1\.0.*1\.00.*0\.4200/ })).toBeVisible();

  await page.getByRole('button', { name: '都到百分位' }).click();
  await expect(parameter(page, 'tenthsA')).toHaveCount(0);
  await expect(parameter(page, 'tenthsB')).toHaveCount(0);
  await expect(parameter(page, 'hundredthsA')).toHaveValue('42');
  await expect(parameter(page, 'hundredthsB')).toHaveValue('36');
  await expect(page.getByRole('img', { name: /0\.42 × 0\.36 = 0\.1512/ })).toBeVisible();

  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(parameter(page, 'hundredthsA')).toHaveValue('24');
  await expect(parameter(page, 'hundredthsB')).toHaveValue('36');
});

test('320px 窄屏可提交六道练习，Hash 深链刷新保留草稿与默认值', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(6);
  for (const [index, answer] of ['0.0864', '0.0100', '0.6000', '0.2160', '0.0720', '0.1800'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(6);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-times-decimal$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(parameter(page, 'hundredthsA')).toHaveValue('24');
  await expect(parameter(page, 'tenthsA')).toHaveCount(0);
  await expect(parameter(page, 'hundredthsB')).toHaveValue('36');
  await expect(parameter(page, 'tenthsB')).toHaveCount(0);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});

test('双十分位模式显示补零、覆盖边界并恢复隐藏控制值', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  const mode = page.getByRole('button', { name: '都到十分位' });

  await parameter(page, 'hundredthsA').fill('42');
  await parameter(page, 'hundredthsB').fill('36');
  await page.getByRole('button', { name: 'A 到十分位，B 到百分位' }).click();
  await parameter(page, 'tenthsA').fill('2');
  await page.getByRole('button', { name: 'A 到百分位，B 到十分位' }).click();
  await parameter(page, 'tenthsB').fill('8');
  await mode.click();
  await expect(parameter(page, 'hundredthsA')).toHaveCount(0);
  await expect(parameter(page, 'hundredthsB')).toHaveCount(0);
  await expect(parameter(page, 'tenthsA')).toHaveValue('2');
  await expect(parameter(page, 'tenthsB')).toHaveValue('8');
  await expect(page.getByRole('img', { name: /因数 A 输入 0\.2，补零为 0\.20.*因数 B 输入 0\.8，补零为 0\.80.*0\.1600/ })).toBeVisible();
  const paddingLines = page.getByTestId('decimal-decimal-multiplication-padding').locator('tspan');
  await expect(paddingLines).toHaveCount(2);
  await expect(paddingLines.nth(0)).toHaveText('A 补零：0.2 = 0.20');
  await expect(paddingLines.nth(1)).toHaveText('B 补零：0.8 = 0.80');
  for (const line of await paddingLines.all()) {
    expect(await line.evaluate((node) => {
      const box = (node as SVGGraphicsElement).getBBox();
      return box.x + box.width <= 560 && box.y + box.height <= 365;
    })).toBe(true);
  }
  await expect(page.getByTestId('decimal-decimal-dimensions')).toHaveAttribute('data-width', '20');
  await expect(page.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-target', '1600');

  await parameter(page, 'tenthsA').fill('0');
  await parameter(page, 'tenthsB').fill('10');
  await expect(page.getByRole('img', { name: /0\.0.*0\.0.*0\.0000/ })).toBeVisible();
  await expect(page.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-target', '0');
  await parameter(page, 'tenthsA').fill('10');
  await expect(page.getByRole('img', { name: /因数 A 输入 1\.0，补零为 1\.00.*因数 B 输入 1\.0，补零为 1\.00.*1\.0000/ })).toBeVisible();
  await expect(page.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-target', '10000');

  for (const width of [320, 390, 1265]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({ width: 320, height: 800 });
  await page.getByRole('button', { name: '都到百分位' }).click();
  await expect(parameter(page, 'hundredthsA')).toHaveValue('42');
  await expect(parameter(page, 'hundredthsB')).toHaveValue('36');
  await expect(parameter(page, 'tenthsA')).toHaveCount(0);
  await expect(parameter(page, 'tenthsB')).toHaveCount(0);
  await expect(page.getByRole('img', { name: /0\.42 × 0\.36 = 0\.1512/ })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
