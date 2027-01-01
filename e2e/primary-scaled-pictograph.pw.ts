import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-scaled-pictograph';
const title = '象形统计图：读图例并比较分类数量';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const symbols = (page: import('@playwright/test').Page) => page.getByTestId('scaled-pictograph-symbol');

test('首页主题计数更新，并可进入固定数据象形图草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-scaled-pictograph$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
});

test('图例单位缩放所有完整图标读数，并支持顺序讲解与单步比较', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  const chart = page.getByRole('img', { name: /四类别象形统计图.*每个完整星形代表 2 票.*香蕉 5 个完整星形，10 票/ });
  await expect(chart).toBeVisible();
  await expect(page.getByTestId('scaled-pictograph-row')).toHaveCount(4);
  await expect(symbols(page)).toHaveCount(14);
  await expect(page.getByTestId('scaled-pictograph-readout')).toContainText('苹果6 票');
  await expect(page.getByTestId('scaled-pictograph-readout')).toContainText('梨8 票');

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(page.getByTestId('scaled-pictograph-stage')).toContainText('第 1 步：先读图例单位');
  await progress.press('End');
  await expect(page.getByTestId('scaled-pictograph-stage')).toContainText('第 4 步：比较分类数量');
  await expect(page.getByTestId('scaled-pictograph-comparison')).toHaveText('香蕉比橙子多 6 票。');
  await expect(symbols(page).evaluateAll((elements) => elements.map((element) => element.getAttribute('data-revealed')))).resolves.toEqual(Array(14).fill('true'));

  const keyUnit = parameter(page, 'keyUnit');
  await keyUnit.focus();
  await page.keyboard.press('End');
  await expect(keyUnit).toHaveValue('5');
  await expect(page.getByRole('img', { name: /每个完整星形代表 5 票.*苹果 3 个完整星形，15 票.*香蕉 5 个完整星形，25 票/ })).toBeVisible();
  await expect(page.getByTestId('scaled-pictograph-comparison')).toHaveText('香蕉比橙子多 15 票。');
});

test('320px窄屏无横向溢出，可完成练习并刷新深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['6', '香蕉', '6'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-scaled-pictograph$/);
  await expect(parameter(page, 'keyUnit')).toHaveValue('2');
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
