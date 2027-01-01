import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-decimal-subtraction-thousandths';
const title = '千分位小数减法中的数位对齐与连续退位';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('千分位减法从首页进入，逐位借位、非负差范围与三位小数可交互', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-subtraction-thousandths$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('img', { name: /5\.003 − 2\.678 = □\.□□□/ })).toBeVisible();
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
  await expect(page.getByTestId('decimal-thousandths-stage')).toContainText('第一步');
  await progress.press('End');
  await expect(page.getByTestId('decimal-thousandths-stage')).toContainText('结果：5.003 − 2.678 = 2.325');
  await expect(page.getByRole('img', { name: /5\.003 − 2\.678 = 2\.325/ })).toBeVisible();
  for (const column of ['tenths', 'hundredths', 'thousandths']) {
    await expect(page.getByTestId(`decimal-thousandths-borrow-${column}`)).toBeVisible();
  }
  await expect(page.getByTestId('decimal-thousandths-readout-result')).toHaveText('2.325');

  await parameter(page, 'wholeA').fill('2');
  await expect(page.getByTestId('decimal-thousandths-input-warning')).toContainText('需要 A≥B');
  await expect(page.getByRole('img', { name: /A=2\.003 小于 B=2\.678/ })).toBeVisible();

  await parameter(page, 'wholeA').fill('4');
  await parameter(page, 'tenthsA').fill('5');
  await parameter(page, 'hundredthsA').fill('2');
  await parameter(page, 'thousandthsA').fill('3');
  await parameter(page, 'wholeB').fill('1');
  await parameter(page, 'tenthsB').fill('2');
  await parameter(page, 'hundredthsB').fill('1');
  await parameter(page, 'thousandthsB').fill('8');
  await expect(page.getByRole('img', { name: /4\.523 − 1\.218 = 3\.305/ })).toBeVisible();
  await expect(page.getByTestId('decimal-thousandths-readout-result')).toHaveText('3.305');
});

test('320px 窄屏可完成三道练习，Hash 深链刷新后回到默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['3.655', '3.305', '8.998'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-subtraction-thousandths$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(parameter(page, 'wholeA')).toHaveValue('5');
  await expect(parameter(page, 'thousandthsA')).toHaveValue('3');
  await expect(parameter(page, 'wholeB')).toHaveValue('2');
  await expect(parameter(page, 'thousandthsB')).toHaveValue('8');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
