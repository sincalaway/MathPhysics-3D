import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';
const url = '/#/topic/senior-damped-harmonic-motion';

test('目录和阻尼专题默认状态', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
  await page.locator('#senior-physics-catalog').getByRole('link', { name: '一维水平弹簧—质点线性阻尼运动' }).click();
  await expect(page.getByRole('heading', { name: '一维水平弹簧—质点线性阻尼运动', level: 1 })).toBeVisible();
  await expect(page.getByTestId('damped-harmonic-readouts')).toContainText('无阻尼退化');
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('OpenStax《College Physics 2e》§16.7 Damped Harmonic Motion')).toBeVisible();
});

test('连续阻尼滑块与动态精确临界按钮验证零振幅', async ({ page }) => {
  await page.goto(url);
  const readouts = page.getByTestId('damped-harmonic-readouts');
  const damping = page.getByRole('slider', { name: /阻尼系数/ });
  await expect(readouts).toContainText('无阻尼退化');
  await damping.fill('4'); await expect(readouts).toContainText('欠阻尼');
  await page.getByRole('slider', { name: '动画进度' }).fill('0.2');
  await expect(page.getByTestId('damped-force-arrow')).toHaveAttribute('marker-end', 'url(#damped-force-marker)');
  await damping.fill('20'); await expect(readouts).toContainText('过阻尼');
  await page.getByRole('button', { name: '设为精确临界值 c₍crit₎' }).click();
  await expect(readouts).toContainText('临界阻尼');
  await page.getByRole('slider', { name: '质量 m' }).fill('2');
  await page.getByRole('slider', { name: '劲度系数 k' }).fill('18');
  await page.getByRole('button', { name: '设为精确临界值 c₍crit₎' }).click();
  await expect(readouts).toContainText('临界阻尼');
  await page.getByRole('slider', { name: '劲度系数 k' }).fill('80');
  await page.getByRole('button', { name: '设为精确临界值 c₍crit₎' }).click();
  await expect(readouts).toContainText('临界阻尼');
  expect(Number(await damping.inputValue())).toBeGreaterThan(25);
  expect(Number(await damping.inputValue())).toBeLessThanOrEqual(26);
  await page.getByRole('slider', { name: /初位移/ }).fill('0');
  await expect(readouts).toContainText('0.000 m · 0');
});

test('时间端点、播放重置和键盘横向浏览可访问', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 }); await page.goto(url);
  const progress = page.getByRole('slider', { name: '动画进度' }); await progress.fill('0.95');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(progress).toHaveValue('1', { timeout: 5000 });
  await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
  await expect(readouts(page)).toContainText('100%');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect.poll(async () => Number(await progress.inputValue())).toBeLessThan(1);
  await page.getByRole('button', { name: '重置动画和参数' }).click(); await expect(progress).toHaveValue('0');
  const stage = page.getByRole('region', { name: /线性阻尼运动图/ }); await stage.focus(); const before = await stage.evaluate((el) => el.scrollLeft); await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((el) => el.scrollLeft)).toBeGreaterThan(before);
  const size = await stage.evaluate((el) => ({ clientWidth: el.clientWidth, scrollWidth: el.scrollWidth })); expect(size.scrollWidth).toBeGreaterThan(size.clientWidth); expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
function readouts(page: import('@playwright/test').Page) { return page.getByTestId('damped-harmonic-readouts'); }
