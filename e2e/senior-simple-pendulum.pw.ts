import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const url = '/#/topic/senior-simple-pendulum';

test('首页总数、目录数量与单摆详情入口', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
  await expect(page.locator('#senior-physics-catalog')).toContainText(`高中物理 · 首批${SENIOR_PHYSICS_TOPIC_COUNT}项`);
  await page.locator('#senior-physics-catalog').getByRole('link', { name: '理想小角度单摆' }).click();

  await expect(page.getByRole('heading', { name: '理想小角度单摆', level: 1 })).toBeVisible();
  await expect(page.getByText(`当前目录共 ${COURSE_TOTAL_COUNT} 条演示知识点`)).toBeVisible();
});

test('默认读数、四个关键相位与循环端点', async ({ page }) => {
  await page.goto(url);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const output = page.getByTestId('simple-pendulum-readouts');

  await expect(output).toContainText(/0%.*最大正角.*静止/);
  await expect(output).toContainText('0.000 s / T=2.007 s');
  await expect(output).toContainText('10.00° = 0.1745 rad');

  for (const [value, phase] of [
    ['0.25', '25% · 最低点，向左'],
    ['0.5', '50% · 最大负角，静止'],
    ['0.75', '75% · 最低点，向右'],
  ] as const) {
    await progress.fill(value);
    await expect(output).toContainText(phase);
  }
  await progress.evaluate((element) => element.setAttribute('step', '0.001'));
  await progress.fill('0.254');
  await expect(output).toContainText('接近');
  await progress.fill('1');
  await expect(output).toContainText('100%');
  await expect(output).toContainText('最大正角，静止（与起始相位相同）');
  await progress.fill('0');
  await expect(output).toContainText('0.000 s / T=2.007 s');
});

test('摆长、重力、振幅参数联动并可重置', async ({ page }) => {
  await page.goto(url);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const length = page.getByRole('slider', { name: '摆长 L' });
  const gravity = page.getByRole('slider', { name: '重力加速度 g' });
  const amplitude = page.getByRole('slider', { name: '最大角 θ₀' });

  await expect(length).toHaveValue('1');
  await expect(gravity).toHaveValue('9.8');
  await expect(amplitude).toHaveValue('10');
  await expect(page.getByTestId('simple-pendulum-readouts')).toContainText('T=2.007 s');

  await length.fill('1.5');
  await gravity.fill('4.9');
  await amplitude.fill('15');
  await expect(length).toHaveValue('1.5');
  await expect(gravity).toHaveValue('4.9');
  await expect(amplitude).toHaveValue('15');
  await expect(page.getByTestId('simple-pendulum-readouts')).toContainText('15.00°');
  await expect(page.getByTestId('simple-pendulum-readouts')).not.toContainText('T=2.007 s');

  await progress.fill('0.5');
  await expect(page.getByTestId('simple-pendulum-readouts')).toContainText('50% · 最大负角，静止');
  await amplitude.fill('0');
  await progress.fill('0.25');
  await expect(page.getByTestId('simple-pendulum-readouts')).toContainText('静止');
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(length).toHaveValue('1');
  await expect(gravity).toHaveValue('9.8');
  await expect(amplitude).toHaveValue('10');
  await expect(page.getByTestId('simple-pendulum-readouts')).toContainText('0%');
});

test('播放到一个周期后暂停，重新播放从头开始', async ({ page }) => {
  await page.goto(url);
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.fill('0.99');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(progress).toHaveValue('1');
  await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await expect.poll(async () => Number(await progress.inputValue())).toBeLessThan(1);
});

test('小角度近似说明、窄屏无页面溢出且图形可键盘到达', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto(url);

  await expect(page.getByText(/最大角≤15°.*sinθ≈θ/)).toBeVisible();
  await expect(page.getByText(/不模拟大角度精确周期/)).toBeVisible();

  const stage = page.getByRole('region', { name: /理想小角度单摆图.*左右方向键/ });
  await stage.focus();
  await expect(stage).toBeFocused();
  const before = await stage.evaluate((element) => element.scrollLeft);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(before);
  await expect(stage).toBeFocused();
  const stageSize = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(stageSize.scrollWidth).toBeGreaterThan(stageSize.clientWidth);

  const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(pageWidth).toBeLessThanOrEqual(320);
  await expect(page.getByRole('slider', { name: '动画进度' })).toBeVisible();
});
