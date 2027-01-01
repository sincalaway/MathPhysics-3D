import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-number-composition';
const title = '20 以内数的组成：十和个位';

test('首页可进入20以内数的组成草稿并显示更新后的主题总数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-number-composition$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('分步显示整体数、十格条与个位，核验0和20边界', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByTestId('primary-number-composition-stage')).toContainText('第 1 步');

  const progress = page.getByRole('slider', { name: '讲解进度' });
  await progress.press('End');
  await expect(page.getByTestId('primary-number-composition-stage')).toContainText('第 3 步');
  await expect(page.getByTestId('primary-number-composition-equation')).toContainText('14 = 10 × 1 + 4');
  await expect(page.getByTestId('primary-number-composition-ten-cell')).toHaveCount(10);
  await expect(page.getByTestId('primary-number-composition-one-unit')).toHaveCount(4);

  const number = page.getByRole('slider', { name: '整体数 n' });
  await number.press('End');
  await expect(page.getByTestId('primary-number-composition-equation')).toContainText('20 = 10 × 2 + 0');
  await expect(page.getByTestId('primary-number-composition-ten-cell')).toHaveCount(20);
  await expect(page.getByTestId('primary-number-composition-one-unit')).toHaveCount(0);
  await number.press('Home');
  await expect(page.getByTestId('primary-number-composition-equation')).toContainText('0 = 10 × 0 + 0');
  await expect(page.getByText('还没有完整的一十')).toBeVisible();
});

test('320px窄屏无横向溢出并可完成十位数练习', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const answer = page.getByRole('textbox', { name: '练习答案' }).first();
  await answer.fill('1');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
