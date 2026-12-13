import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const url = '/#/topic/senior-simple-harmonic-energy';

test('首页统计、目录与关键端点和四分之一相位', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
  await page.locator('#senior-physics-catalog').getByRole('link', { name: '简谐运动中的动能、弹性势能与机械能转化' }).click();
  const progress = page.getByRole('slider', { name: '动画进度' });
  const readout = page.getByTestId('harmonic-energy-readouts');
  await expect(readout).toContainText('0%');
  await progress.fill('0.25');
  await expect(readout).toContainText('平衡位置，动能最大');
  await expect(readout).toContainText('0.000 m');
  await progress.fill('1');
  await expect(readout).toContainText('100%');
  await expect(readout).toContainText('机械能');
});

test('关键相位及中间相位显示正确的 U、K、E', async ({ page }) => {
  await page.goto(url);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const readout = page.getByTestId('harmonic-energy-readouts');
  for (const [phase, potential, kinetic] of [
    ['0', '0.050', '0.000'], ['0.10', '0.033', '0.017'],
    ['0.25', '0.000', '0.050'], ['0.5', '0.050', '0.000'],
    ['0.75', '0.000', '0.050'], ['1', '0.050', '0.000'],
  ]) {
    await progress.fill(phase);
    await expect(readout.locator('div').filter({ hasText: '弹性势能 U' }).locator('strong')).toHaveText(`${potential} J`);
    await expect(readout.locator('div').filter({ hasText: '动能 K' }).locator('strong')).toHaveText(`${kinetic} J`);
    await expect(readout.locator('div').filter({ hasText: '机械能 E' }).locator('strong')).toHaveText('0.050 J');
    expect(Number(potential) + Number(kinetic)).toBeCloseTo(0.05, 6);
  }
});

test('零振幅静止且全部能量条为零，保留特征周期', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('slider', { name: /振幅/ }).fill('0');
  const readout = page.getByTestId('harmonic-energy-readouts');
  await expect(readout).toContainText('平衡位置静止，能量为零');
  await expect(readout).toContainText('0.000 J');
  await expect(readout).toContainText('0.993 s');
  for (const selector of ['.energy-total-bar', '.energy-potential-bar', '.energy-kinetic-bar']) {
    await expect(page.locator(selector)).toHaveAttribute('width', '0');
  }
});

test('参数联动、播放到端点后重播重置与窄屏键盘操作', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto(url);
  const mass = page.getByRole('slider', { name: /质量/ });
  await mass.fill('2');
  await expect(page.getByTestId('harmonic-energy-readouts')).toContainText('1.405 s');
  const stage = page.getByRole('region', { name: /一维简谐运动能量图/ });
  await stage.focus();
  const before = await stage.evaluate((el) => el.scrollLeft);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((el) => el.scrollLeft)).toBeGreaterThan(before);
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.fill('1');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(progress).toHaveValue('0');
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(mass).toHaveValue('1');
});
