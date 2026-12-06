import { expect, test } from '@playwright/test';
const url = '/#/topic/senior-finite-amplitude-pendulum';
test('有限振幅单摆页面、公式读数与参数边界', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '有限振幅单摆周期与小角度周期比较', level: 1 })).toBeVisible();
  await expect(page.getByTestId('finite-pendulum-readouts')).toContainText('T₀2.007 s');
  const amplitude = page.getByRole('slider', { name: '振幅 θ₀' });
  await expect(amplitude).toHaveValue('30');
  await amplitude.fill('60');
  await expect(page.getByTestId('finite-pendulum-readouts')).toContainText('T=2.154 s');
  await amplitude.fill('0');
  await expect(page.getByTestId('finite-pendulum-readouts')).toContainText('零振幅，静止于平衡位置');
});
test('相位、长度、重力、振幅联动及重置', async ({ page }) => {
  await page.goto(url);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const length = page.getByRole('slider', { name: '摆长 L' });
  const gravity = page.getByRole('slider', { name: '重力加速度 g' });
  const amplitude = page.getByRole('slider', { name: '振幅 θ₀' });
  const output = page.getByTestId('finite-pendulum-readouts');
  await amplitude.fill('60');
  for (const [value, phase] of [['0.25', '25% · 最低点，向左'], ['0.5', '50% · 最大负角，静止'], ['0.75', '75% · 最低点，向右'], ['1', '100% · 最大正角，静止（与起始相位相同）']] as const) {
    await progress.fill(value);
    await expect(output).toContainText(phase);
  }
  await length.fill('2');
  await gravity.fill('4.9');
  await expect(output).toContainText('T=4.308 s');
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(length).toHaveValue('1');
  await expect(gravity).toHaveValue('9.8');
  await expect(amplitude).toHaveValue('30');
  await expect(progress).toHaveValue('0');
});
test('播放到周期终点会暂停，再次播放从头开始', async ({ page }) => {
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
test('动画图形独立可聚焦并可用键盘横移，窄屏无页面溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto(url);
  const stage = page.getByRole('region', { name: /有限振幅理想单摆图.*左右方向键/ });
  await stage.focus();
  await expect(stage).toBeFocused();
  const before = await stage.evaluate((element) => element.scrollLeft);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
