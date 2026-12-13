import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';
const url = '/#/topic/senior-simple-harmonic-motion';
test('首页数量、目录注册与简谐运动默认读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
  await expect(page.locator('#senior-physics-catalog')).toContainText(`高中物理 · 首批${SENIOR_PHYSICS_TOPIC_COUNT}项`);
  await page.locator('#senior-physics-catalog').getByRole('link', { name: '一维理想水平弹簧—质点简谐运动' }).click();
  await expect(page.getByRole('heading', { name: '一维理想水平弹簧—质点简谐运动', level: 1 })).toBeVisible();
  await expect(page.getByTestId('simple-harmonic-readouts')).toContainText('0%'); await expect(page.getByTestId('simple-harmonic-readouts')).toContainText('v=0');
});
test('覆盖四个关键相位、进度端点、参数控件与重置', async ({ page }) => {
  await page.goto(url); const progress = page.getByRole('slider', { name: '动画进度' });
  for (const [value, text] of [['0','最大正位移'], ['0.25','x=0'], ['0.5','v=0'], ['0.75','x=0'], ['1','最大正位移']] as const) { await progress.fill(value); await progress.dispatchEvent('input'); await expect(page.getByTestId('simple-harmonic-readouts')).toContainText(text); }
  const amplitude = page.getByRole('slider', { name: /振幅/ }); await amplitude.fill('0.1'); await amplitude.dispatchEvent('input'); await expect(page.getByTestId('simple-harmonic-readouts')).toContainText('0.100 m');
  await page.getByRole('button', { name: '重置动画和参数' }).click(); await expect(progress).toHaveValue('0'); await expect(amplitude).toHaveValue('0.05');
});
test('窄屏图形区域可聚焦并用方向键横向查看且页面不溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 }); await page.goto(url);
  const stage = page.getByRole('region', { name: /一维简谐运动图/ });
  await stage.focus(); await expect(stage).toBeFocused();
  const before = await stage.evaluate((el) => el.scrollLeft);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((el) => el.scrollLeft)).toBeGreaterThan(before);
  await page.keyboard.press('ArrowLeft');
  const size = await stage.evaluate((el) => ({ clientWidth: el.clientWidth, scrollWidth: el.scrollWidth }));
  expect(size.scrollWidth).toBeGreaterThan(size.clientWidth);
  const pageSize = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(pageSize).toBeLessThanOrEqual(320);
});
