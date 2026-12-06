import { expect, test } from '@playwright/test';

const topicUrl = '/#/topic/senior-work-energy-theorem';

test('功—能定理专题展示公式、默认读数并可用滑块交互', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '功—能定理：净功改变动能' })).toBeVisible();
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('End');
  await expect(page.getByRole('img', { name: /当前实际位移 4\.00 米（请求位移 4\.00 米），净功 \+24\.00 焦耳.*当前动能 28\.00 焦耳/ })).toBeVisible();
  await expect(page.getByTestId('work-energy-readouts').getByText('Wₙₑₜ=K−Kᵢ')).toBeVisible();
  const force = page.getByRole('slider', { name: /恒合力/ });
  await force.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(force).toHaveValue('5');
  await expect(page.getByText('+20.00 J').first()).toBeVisible();
});

test('负力按钮或滑块在停止位置截断，并保持方向、能量和无障碍数值一致', async ({ page }) => {
  await page.goto(topicUrl);
  const force = page.getByRole('slider', { name: /恒合力/ });
  const progress = page.getByRole('slider', { name: '动画进度' });
  await force.fill('-10');
  await progress.press('End');
  const stage = page.getByRole('region', { name: /功—能定理示意图/ });
  await expect(stage).toHaveAttribute('data-force-direction', 'left');
  await expect(stage).toHaveAttribute('data-stopped', 'true');
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', /当前实际位移 0\.40 米（请求位移 4\.00 米）.*净功 -4\.00 焦耳.*当前动能 0\.00 焦耳.*停止后不模拟反向运动/);
  await expect(stage.getByTestId('work-energy-readouts')).toContainText('实际位移 s0.40 m');
  await expect(stage.getByTestId('work-energy-readouts')).toContainText('净功 Wₙₑₜ-4.00 J');
  await expect(stage.getByTestId('work-energy-readouts')).toContainText('当前动能 K0.00 J');
  await expect(stage.locator('.energy-work-negative-bar')).toBeVisible();
});

test('零力不绘制方向箭头，窄屏左右键改变真实 scrollLeft', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const force = page.getByRole('slider', { name: /恒合力/ });
  await force.fill('0');
  const stage = page.getByRole('region', { name: /功—能定理示意图/ });
  await expect(stage).toHaveAttribute('data-force-direction', 'none');
  await expect(stage.locator('line[stroke="#edc879"]')).toHaveCount(0);
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await stage.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
});
