import { expect, test } from '@playwright/test';

const topicUrl = '/#/topic/senior-photoelectric-effect';
const stage = (page: import('@playwright/test').Page) => page.getByTestId('photoelectric-effect-stage');

test('光电效应默认值展示能量收支与阈值', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '光电效应：单色光照射单一金属' })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(stage(page).locator('.photoelectric-readouts strong').filter({ hasText: '3.0996 eV' })).toBeVisible();
  await expect(stage(page).locator('.photoelectric-readouts strong').filter({ hasText: '504.0008 nm' })).toBeVisible();
  await expect(stage(page)).toContainText('0.6396 V');
  await expect(stage(page).getByRole('img')).toHaveAccessibleName(/发生光电发射/);
});

test('波长超过阈值时不发射，边界参数可重置', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('slider', { name: '单色光波长 λ' }).fill('800');
  await expect(stage(page)).toHaveAttribute('data-emitted', 'false');
  await expect(stage(page).getByRole('img')).toHaveAccessibleName(/无光电子/);
  await expect(stage(page)).toContainText('最大初动能 Kmax不适用');
  await expect(stage(page)).toContainText('截止电压大小 Vs = 不适用');
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByRole('slider', { name: '单色光波长 λ' })).toHaveValue('400');
  await expect(stage(page)).toHaveAttribute('data-emitted', 'true');
});

test('窄屏可横向滚动、讲解进度和练习可达', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const s = stage(page);
  const dimensions = await s.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await s.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => s.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.getByRole('slider', { name: '动画进度' }).fill('0.4');
  await expect(s).toHaveAttribute('data-progress', '0.400');
  await expect(page.getByRole('textbox', { name: '练习答案' }).first()).toBeVisible();
});
