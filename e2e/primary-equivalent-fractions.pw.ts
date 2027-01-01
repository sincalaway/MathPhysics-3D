import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-equivalent-fractions';
const title = '等值分数：同乘分子和分母表示同一部分';

test('首页可进入等值分数草稿并显示更新后的主题总数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-equivalent-fractions$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认 1/2 逐步细分为 2/4 并说明同一部分不变', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByTestId('equivalent-fractions-stage')).toContainText('第 1 步');
  await expect(page.getByTestId('equivalent-fractions-whole')).toBeVisible();
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.fill('0.5');
  await expect(page.getByTestId('equivalent-fractions-stage')).toContainText('每一份再平均分成 k=2 份');
  await expect(page.getByTestId('equivalent-fractions-refined-whole')).toBeVisible();
  await progress.press('End');
  await expect(page.getByTestId('equivalent-fractions-formula')).toHaveText('1/2 = 2/4');
  await expect(page.getByTestId('equivalent-fractions-readout')).toContainText('× 2 / × 2');
});

test('倍率与分子分母端点联动，非法分子不会生成虚假等式', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  const denominator = page.getByRole('slider', { name: '原分母 n', exact: true });
  const numerator = page.getByRole('slider', { name: '原分子 a', exact: true });
  const multiplier = page.getByRole('slider', { name: '每一份再分成 k 份', exact: true });
  const progress = page.getByRole('slider', { name: '动画进度' });
  await denominator.fill('3');
  await numerator.fill('2');
  await multiplier.fill('3');
  await progress.press('End');
  await expect(page.getByTestId('equivalent-fractions-formula')).toHaveText('2/3 = 6/9');
  await denominator.fill('10');
  await numerator.fill('10');
  await multiplier.fill('6');
  await expect(page.getByTestId('equivalent-fractions-formula')).toHaveText('10/10 = 60/60');
  await expect(page.getByRole('slider', { name: '原分母 n', exact: true })).toHaveAttribute('max', '10');
  await expect(page.getByRole('slider', { name: '每一份再分成 k 份', exact: true })).toHaveAttribute('max', '6');
});

test('320px 窄屏可横向查看等分示意、提交练习并刷新深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const diagram = page.getByTestId('equivalent-fractions-scroll');
  await diagram.focus();
  await diagram.press('ArrowRight');
  await expect.poll(() => diagram.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  const answer = page.getByRole('textbox', { name: '练习答案' }).first();
  await answer.fill('2/4');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  await page.reload();
  await expect(page).toHaveURL(new RegExp(`${topicPath}$`));
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByTestId('equivalent-fractions-formula')).toHaveText('整体不变：每一份再等分，选中的总量也不变');
});
