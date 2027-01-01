import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-fraction-simplification';
const title = '分数约分为最简分数';

test('首页可进入约分专题并显示新增后的主题总数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-fraction-simplification$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('10/15 按最大公因数 5 约分并在末步验证互质', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.fill('0.5');
  await expect(page.getByTestId('fraction-simplification-stage')).toContainText('每 5 个原等份合成 1 组');
  await expect(page.getByTestId('fraction-simplification-groups')).toHaveCount(1);
  await expect(page.getByTestId('fraction-simplification-operation')).toContainText('10÷5=2；15÷5=3');
  await progress.press('End');
  await expect(page.getByTestId('fraction-simplification-formula')).toHaveText('10/15 = (10÷5)/(15÷5) = 2/3');
  await expect(page.getByTestId('fraction-simplification-check')).toContainText('gcd(2, 3)=1');
});

test('非法分数不会显示虚假的最简结果', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await page.getByRole('slider', { name: '分母 b', exact: true }).fill('10');
  await page.getByRole('slider', { name: '分子 a', exact: true }).fill('10');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('fraction-simplification-stage')).toContainText('参数无效');
  await expect(page.getByTestId('fraction-simplification-error')).toContainText('分子为 1 到分母减 1');
  await expect(page.getByTestId('fraction-simplification-formula')).toContainText('结果暂不显示');
  await expect(page.getByTestId('fraction-simplification-check')).toHaveCount(0);
});

test('320px 窄屏可以提交约分练习并刷新专题深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const answer = page.getByRole('textbox', { name: '练习答案' }).first();
  await answer.fill('2/3');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  await page.reload();
  await expect(page).toHaveURL(new RegExp(`${topicPath}$`));
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByTestId('fraction-simplification-stage')).toContainText('第 1 步');
});
