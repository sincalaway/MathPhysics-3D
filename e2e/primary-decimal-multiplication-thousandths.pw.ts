import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-decimal-times-integer-thousandths';
const title = '千分位小数乘整数：逐列计算与进位';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('千分位乘法从首页进入，逐列进位、固定三位积并可调参数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-times-integer-thousandths$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('img', { name: /2\.037×4=□\.□□□/ })).toBeVisible();
  const formula = page.getByRole('complementary').getByRole('math').first();
  await expect(formula).toHaveAttribute('aria-busy', 'false');
  await expect(formula.locator('.katex-error')).toHaveCount(0);

  for (const width of [320, 390, 1265]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({ width: 390, height: 844 });

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(page.getByTestId('decimal-integer-multiplication-thousandths-stage')).toContainText('写成整数个千分之一');
  await progress.press('End');
  await expect(page.getByTestId('decimal-integer-multiplication-thousandths-stage')).toContainText('结果：2.037×4=8.148');
  await expect(page.getByRole('img', { name: /2\.037×4=8\.148/ })).toBeVisible();
  await expect(page.getByTestId('decimal-integer-multiplication-thousandths-result')).toHaveText('8.148');

  await parameter(page, 'wholePart').fill('9');
  await parameter(page, 'tenths').fill('9');
  await parameter(page, 'hundredths').fill('9');
  await parameter(page, 'thousandths').fill('9');
  await parameter(page, 'multiplier').fill('9');
  await expect(page.getByRole('img', { name: /9\.999×9=89\.991/ })).toBeVisible();
  await expect(page.getByTestId('decimal-integer-multiplication-thousandths-result')).toHaveText('89.991');
});

test('320px 窄屏可完成练习，刷新深链后恢复默认值', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(4);
  for (const [index, answer] of ['8.148', '17.991', '89.991', '2.500'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(4);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-times-integer-thousandths$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(parameter(page, 'wholePart')).toHaveValue('2');
  await expect(parameter(page, 'hundredths')).toHaveValue('3');
  await expect(parameter(page, 'thousandths')).toHaveValue('7');
  await expect(parameter(page, 'multiplier')).toHaveValue('4');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
