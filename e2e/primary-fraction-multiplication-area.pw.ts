import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-fraction-multiplication-area';
const title = '分数乘法：用矩形面积模型理解分数相乘';

test('首页可进入正真分数乘法专题并显示更新后的主题数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-fraction-multiplication-area$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('2/3×3/5 的矩形网格显示 6 个交叉格、15 个总格并得到 2/5', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.fill('0.5');
  await expect(page.getByTestId('fraction-multiplication-area-operation')).toContainText('重叠小格 6 个 ÷ 总小格 15 个 = 6/15');
  await expect(page.getByTestId('fraction-multiplication-area-cell')).toHaveCount(15);
  await progress.press('End');
  await expect(page.getByTestId('fraction-multiplication-area-formula')).toHaveText('2/3 × 3/5 = 6/15 = 2/5');
  await expect(page.getByTestId('fraction-multiplication-area-readout')).toContainText('乘积最简形式2/5');
});

test('非法正真分数参数不绘制乘积网格或伪造结果', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await page.getByRole('slider', { name: '因数 A 分母 b', exact: true }).fill('2');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('fraction-multiplication-area-stage')).toContainText('参数无效');
  await expect(page.getByTestId('fraction-multiplication-area-error')).toContainText('1≤a<b≤12');
  await expect(page.getByTestId('fraction-multiplication-area-cell')).toHaveCount(0);
  await expect(page.getByTestId('fraction-multiplication-area-formula')).toContainText('结果暂不显示');
});

test('320px窄屏可提交乘法练习并刷新专题深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const answer = page.getByRole('textbox', { name: '练习答案' }).first();
  await answer.fill('2/5');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  await page.reload();
  await expect(page).toHaveURL(new RegExp(`${topicPath}$`));
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByTestId('fraction-multiplication-area-stage')).toContainText('第 1 步');
});
