import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-decimal-integer-division';
const title = '小数除以整数：按百分之一份数做竖式';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('小数除以整数可从首页进入，百分位模型和余数舍入随参数更新', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-integer-division$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('img', { name: /6\.48 ÷ 3 等于 2\.16.*648 ÷ 3 = 216 个百分之一/ })).toBeVisible();
  const formula = page.getByRole('math', { name: /公式：H=/ });
  await expect(formula).toHaveAttribute('aria-busy', 'false');
  await expect(formula.locator('.katex-error')).toHaveCount(0);

  for (const width of [320, 390, 1265]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({ width: 390, height: 844 });

  const progress = page.getByRole('slider', { name: '讲解进度' });
  await progress.press('Home');
  await expect(page.getByTestId('decimal-integer-division-stage')).toContainText('第 1 步');
  await progress.press('End');
  await expect(page.getByTestId('decimal-integer-division-stage')).toContainText('第 4 步');
  await expect(page.getByTestId('decimal-integer-division-long-quotient')).toHaveText('2.16');
  await expect(page.getByTestId('decimal-integer-division-remainder-step')).toContainText('648 ÷ 3 = 216 个百分之一');

  await parameter(page, 'dividendHundredths').fill('399');
  await parameter(page, 'divisor').fill('8');
  await expect(page.getByRole('img', { name: /3\.99 ÷ 8 约等于 0\.50/ })).toBeVisible();
  await expect(page.getByTestId('decimal-integer-division-third-digit')).toContainText('第三位小数是 8');
  await expect(page.getByTestId('decimal-integer-division-rounding-step')).toContainText('百分位进 1');

  await parameter(page, 'dividendHundredths').fill('0');
  await expect(page.getByRole('img', { name: /0\.00 ÷ 8 等于 0\.00/ })).toBeVisible();
  await parameter(page, 'dividendHundredths').fill('999');
  await parameter(page, 'divisor').fill('1');
  await expect(page.getByRole('img', { name: /9\.99 ÷ 1 等于 9\.99/ })).toBeVisible();
  await parameter(page, 'dividendHundredths').fill('1');
  await parameter(page, 'divisor').fill('9');
  await expect(page.getByRole('img', { name: /0\.01 ÷ 9 约等于 0\.00/ })).toBeVisible();
  await expect(page.getByText(/原商仍可能大于零/)).toBeVisible();
  await parameter(page, 'divisor').fill('2');
  await expect(page.getByRole('img', { name: /0\.01 ÷ 2 约等于 0\.01/ })).toBeVisible();
  await expect(page.getByTestId('decimal-integer-division-rounding-step')).toContainText('第三位是 5，百分位进 1');

  await page.getByRole('button', { name: '到十分位，补 0' }).click();
  await expect(parameter(page, 'dividendHundredths')).toHaveCount(0);
  await expect(parameter(page, 'dividendTenths')).toHaveValue('64');
  await expect(page.getByRole('img', { name: /6\.4 ÷ 2 等于 3\.20.*十分位被除数 6\.4 补写为 6\.40/ })).toBeVisible();
  await expect(page.getByTestId('decimal-integer-division-long-dividend')).toHaveText('6.40');
  await expect(page.getByTestId('decimal-integer-division-hundredths-step')).toContainText('补零对齐：6.4 = 6.40');
  await parameter(page, 'dividendTenths').fill('65');
  await expect(page.getByRole('img', { name: /6\.5 ÷ 2 等于 3\.25/ })).toBeVisible();
  await page.getByRole('button', { name: '到百分位' }).click();
  await expect(parameter(page, 'dividendHundredths')).toHaveValue('1');
  await expect(page.getByRole('img', { name: /0\.01 ÷ 2 约等于 0\.01/ })).toBeVisible();

  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(parameter(page, 'dividendHundredths')).toHaveValue('648');
  await expect(parameter(page, 'divisor')).toHaveValue('3');
});

test('320px 窄屏可提交四道练习，Hash 深链刷新后恢复草稿和默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(4);
  for (const [index, answer] of ['0.18', '0.31', '0.17', '3.20'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(4);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-integer-division$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(parameter(page, 'dividendHundredths')).toHaveValue('648');
  await expect(parameter(page, 'divisor')).toHaveValue('3');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
