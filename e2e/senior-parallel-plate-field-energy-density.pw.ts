import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-parallel-plate-field-energy-density';
const stage = (page: import('@playwright/test').Page) => page.getByTestId('senior-parallel-plate-field-energy-density-2d');

test('默认场能密度读数、草稿状态与零电压', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '理想平行板间电场能量密度' })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(stage(page).getByTestId('field-energy-field')).toHaveText('10 kV/m');
  await expect(stage(page).getByTestId('field-energy-density')).toHaveText('0.443 mJ/m³');
  await expect(stage(page).getByTestId('field-energy-volume')).toHaveText('100 cm³');
  await expect(stage(page).getByTestId('field-energy-total')).toHaveText('44.271 nJ');
  await expect(stage(page).getByRole('img')).toHaveAccessibleName(/能量密度在理想匀强场区域内处处相同/);
  await page.getByRole('slider', { name: '电势差 V' }).fill('0');
  await expect(stage(page).getByTestId('field-energy-field')).toHaveText('0 kV/m');
  await expect(stage(page).getByTestId('field-energy-density')).toHaveText('0 mJ/m³');
  await expect(stage(page).getByTestId('field-energy-total')).toHaveText('0 nJ');
  await expect(stage(page).getByTestId('field-energy-arrow')).toHaveCount(0);
  await expect(stage(page).getByRole('img')).toHaveAccessibleName(/零电压时场能量为零/);
});

test('面积、间距与电压变化遵循能量密度和总能量关系', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('slider', { name: '极板面积 A' }).fill('0.2');
  await expect(stage(page).getByTestId('field-energy-density')).toHaveText('0.443 mJ/m³');
  await expect(stage(page).getByTestId('field-energy-total')).toHaveText('88.542 nJ');
  await page.getByRole('slider', { name: '板间距离 d' }).fill('2');
  await expect(stage(page).getByTestId('field-energy-field')).toHaveText('5 kV/m');
  await expect(stage(page).getByTestId('field-energy-density')).toHaveText('0.111 mJ/m³');
  await expect(stage(page).getByTestId('field-energy-total')).toHaveText('44.271 nJ');
  await page.getByRole('slider', { name: '电势差 V' }).fill('20');
  await expect(stage(page).getByTestId('field-energy-field')).toHaveText('10 kV/m');
  await expect(stage(page).getByTestId('field-energy-density')).toHaveText('0.443 mJ/m³');
  await expect(stage(page).getByTestId('field-energy-total')).toHaveText('177.084 nJ');
});

test('静态模型隐藏时间进度与画质控件', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('button', { name: '播放动画' })).toHaveCount(0);
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveCount(0);
  await expect(page.getByRole('group', { name: '画质' })).toHaveCount(0);
  await expect(stage(page)).toHaveAttribute('data-voltage', '10');
  await expect(page.getByText(/无需播放进度/)).toBeVisible();
});

test('320px 窄屏时舞台可键盘横向查看且页面不溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto(url);
  const s = stage(page);
  await expect(s).toHaveAttribute('aria-label', /可横向滚动/);
  await s.focus();
  const { before, maxScrollLeft } = await s.evaluate((el) => ({ before: el.scrollLeft, maxScrollLeft: el.scrollWidth - el.clientWidth }));
  expect(maxScrollLeft).toBeGreaterThan(before);
  await page.keyboard.press('ArrowRight');
  expect(await s.evaluate((el) => el.scrollLeft)).toBe(Math.min(maxScrollLeft, before + 80));
  await expect(page.locator('body')).toHaveJSProperty('scrollWidth', await page.locator('body').evaluate((el) => el.clientWidth));
  await expect(s.getByTestId('field-energy-arrow')).toHaveCount(4);
});
