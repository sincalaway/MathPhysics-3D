import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';
const topicUrl = '/#/topic/senior-standing-wave-string';
test('驻波专题目录、公式来源和默认读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
  await page.locator('#senior-physics-catalog').getByRole('link', { name: '两端固定均匀弦的驻波正常模' }).click();
  await expect(page.getByRole('heading', { name: '两端固定均匀弦的驻波正常模', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText(/OpenStax《University Physics Volume 1》§16.6 Standing Waves and Resonance/)).toBeVisible();
  await expect(page.getByTestId('standing-wave-readouts')).toContainText('63.2456 m/s');
});
test('驻波模式、零振幅、键盘横向浏览和播放重播', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 }); await page.goto(topicUrl);
  const stage = page.getByRole('region', { name: /两端固定弦驻波示意图/ }); await stage.focus();
  const size = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(size.scrollWidth).toBeGreaterThan(size.clientWidth); await page.keyboard.press('ArrowRight'); await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.locator('.parameter-panel').getByRole('button', { name: 'n=6' }).click();
  await expect(page.getByTestId('standing-wave-readouts')).toContainText('模式 n6');
  await expect(page.getByTestId('standing-wave-node')).toHaveCount(7); await expect(page.getByTestId('standing-wave-antinode')).toHaveCount(6);
  const amplitudeControl = page.locator('.parameter-control').filter({ hasText: '行波振幅 A' });
  await expect(amplitudeControl.locator('.range-endpoints')).toContainText('0');
  await expect(amplitudeControl.locator('.range-endpoints')).toContainText('0.001');
  await page.getByRole('slider', { name: '行波振幅 A' }).fill('0'); await expect(page.getByTestId('standing-wave-readouts')).toContainText('0.0000 m = 2A');
  const progress = page.getByRole('slider', { name: '动画进度' }); await progress.fill('0.95'); await page.getByRole('button', { name: '播放动画' }).click(); await expect(progress).toHaveValue('1', { timeout: 5000 });
  await page.getByRole('button', { name: '播放动画' }).click(); await expect.poll(async () => Number(await progress.inputValue())).toBeLessThan(1);
});
