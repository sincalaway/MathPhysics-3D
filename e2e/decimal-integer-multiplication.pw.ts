import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-decimal-times-integer';
const title = '小数乘整数：把小数转化为整数计算';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('小数乘整数从首页进入，演示百分之一换算与扩展最大端点', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-times-integer$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('img', { name: /0\.24 × 3 = 0\.72/ })).toBeVisible();
  const formula = page.getByRole('math', { name: /公式：/ });
  await expect(formula).toHaveAttribute('aria-busy', 'false');
  await expect(formula.locator('.katex-error')).toHaveCount(0);
  for (const width of [320, 390, 1265]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({ width: 390, height: 844 });

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(page.getByTestId('decimal-integer-multiplication-stage')).toContainText('第 1 步');
  await progress.press('End');
  await expect(page.getByTestId('decimal-integer-multiplication-stage')).toContainText('第 4 步');
  await expect(page.getByTestId('decimal-integer-multiplication-calculation')).toContainText('72/100 = 0.72');
  await expect(page.getByTestId('decimal-integer-product-grid')).toHaveAttribute('data-filled', '72');
  const precisionMode = page.getByRole('group', { name: '小数精度' });
  await precisionMode.getByRole('button', { name: '到十分位，补 0' }).click();
  await expect(parameter(page, 'hundredths')).toHaveCount(0);
  await parameter(page, 'wholePart').fill('1');
  await parameter(page, 'tenths').fill('3');
  await parameter(page, 'multiplier').fill('4');
  await expect(page.getByRole('img', { name: /1\.30 × 4 = 5\.20/ })).toBeVisible();
  await expect(page.getByText(/1\.3 = 1\.30/)).toBeVisible();
  await expect(page.getByTestId('decimal-integer-multiplication-calculation')).toContainText('520/100 = 5.20');
  await precisionMode.getByRole('button', { name: '到十分位，补 0' }).click();
  await parameter(page, 'wholePart').fill('9');
  await parameter(page, 'tenths').fill('9');
  await parameter(page, 'multiplier').fill('9');
  await expect(page.getByRole('img', { name: /9\.90 × 9 = 89\.10/ })).toBeVisible();
  await expect(page.getByTestId('decimal-integer-precision-note')).toContainText('9.9 = 9.90');
  for (const width of [320, 390, 1265]) {
    await page.setViewportSize({ width, height: 844 });
    const bounds = await page.getByTestId('decimal-integer-precision-note').evaluate((element) => {
      const box = (element as SVGGraphicsElement).getBBox();
      return { x: box.x, right: box.x + box.width };
    });
    expect(bounds.x).toBeGreaterThanOrEqual(0);
    expect(bounds.right).toBeLessThanOrEqual(560);
    expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await expect(page.getByTestId('decimal-integer-multiplication-calculation')).toContainText('8910/100 = 89.10');
  await precisionMode.getByRole('button', { name: '到百分位' }).click();
  await expect(parameter(page, 'hundredths')).toHaveValue('4');
  await expect(page.getByRole('img', { name: /9\.94 × 9 = 89\.46/ })).toBeVisible();

  await parameter(page, 'wholePart').fill('9');
  await parameter(page, 'tenths').fill('9');
  await parameter(page, 'hundredths').fill('9');
  await parameter(page, 'multiplier').fill('9');
  await progress.press('End');
  await expect(page.getByRole('img', { name: /9\.99 × 9 = 89\.91/ })).toBeVisible();
  await expect(page.getByTestId('decimal-integer-whole-units')).toHaveAttribute('data-count', '89');
  await expect(page.getByTestId('decimal-integer-whole-units')).toHaveAttribute('data-shown', '8');
  await expect(page.getByTestId('decimal-integer-whole-unit-overflow')).toContainText('另有 81 个');
  await expect(page.getByTestId('decimal-integer-product-grid')).toHaveAttribute('data-filled', '91');
  await expect(page.getByTestId('decimal-integer-multiplication-calculation')).toContainText('8991/100 = 89.91');
  await parameter(page, 'multiplier').fill('0');
  await expect(page.getByText('乘数为 0，没有重复组，积为 0.00。')).toBeVisible();
  await expect(page.getByTestId('decimal-integer-product-grid')).toHaveAttribute('data-filled', '0');

  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(parameter(page, 'wholePart')).toHaveValue('0');
  await expect(parameter(page, 'tenths')).toHaveValue('2');
  await expect(parameter(page, 'hundredths')).toHaveValue('4');
  await expect(parameter(page, 'multiplier')).toHaveValue('3');
});

test('320px 窄屏可提交三道练习，Hash 深链刷新保留草稿及默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(4);
  for (const [index, answer] of ['0.72', '5.52', '89.91', '5.20'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(4);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-times-integer$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(parameter(page, 'multiplier')).toHaveValue('3');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
