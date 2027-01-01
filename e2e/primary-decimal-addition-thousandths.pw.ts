import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-decimal-addition-thousandths';
const title = '千分位小数加法中的数位对齐与连续进位';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('千分位加法可从首页进入，连续进位并能更新为十位进位', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-addition-thousandths$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('img', { name: /5\.997 \+ 2\.006 = □□\.□□□/ })).toBeVisible();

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
  await expect(page.getByTestId('decimal-addition-thousandths-stage')).toContainText('小数点上下对齐');
  await progress.press('End');
  await expect(page.getByTestId('decimal-addition-thousandths-stage')).toContainText('结果：5.997 + 2.006 = 8.003');
  await expect(page.getByRole('img', { name: /5\.997 \+ 2\.006 = 8\.003/ })).toBeVisible();
  await expect(page.getByTestId('decimal-addition-thousandths-readout-result')).toHaveText('8.003');
  for (const column of ['hundredths', 'tenths', 'ones']) {
    await expect(page.getByTestId(`decimal-addition-thousandths-carry-${column}`)).toBeVisible();
  }
  await expect(page.getByTestId('decimal-addition-thousandths-carry-tens')).toHaveCount(0);

  await parameter(page, 'wholeA').fill('1');
  await parameter(page, 'tenthsA').fill('9');
  await parameter(page, 'hundredthsA').fill('9');
  await parameter(page, 'thousandthsA').fill('9');
  await parameter(page, 'wholeB').fill('8');
  await parameter(page, 'tenthsB').fill('0');
  await parameter(page, 'hundredthsB').fill('0');
  await parameter(page, 'thousandthsB').fill('1');
  await expect(page.getByRole('img', { name: /1\.999 \+ 8\.001 = 10\.000/ })).toBeVisible();
  await expect(page.getByTestId('decimal-addition-thousandths-readout-result')).toHaveText('10.000');
  await expect(page.getByTestId('decimal-addition-thousandths-carry-tens')).toBeVisible();
});

test('320px 窄屏可完成三道练习，Hash 深链刷新后回到默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['8.003', '10.000', '19.998'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await parameter(page, 'wholeA').fill('1');
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-addition-thousandths$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(parameter(page, 'wholeA')).toHaveValue('5');
  await expect(parameter(page, 'tenthsA')).toHaveValue('9');
  await expect(parameter(page, 'thousandthsA')).toHaveValue('7');
  await expect(parameter(page, 'wholeB')).toHaveValue('2');
  await expect(parameter(page, 'thousandthsB')).toHaveValue('6');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
