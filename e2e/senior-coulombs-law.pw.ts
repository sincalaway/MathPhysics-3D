import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-coulombs-law-point-charges';
const stage = (page: import('@playwright/test').Page) => page.getByTestId('senior-coulombs-law-2d');

 test('默认点电荷读数、草稿状态与相互吸引方向', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '库仑定律：同一直线上两个点电荷间的作用力' })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(stage(page).getByTestId('coulombs-q1')).toHaveText('+2 μC');
  await expect(stage(page).getByTestId('coulombs-q2')).toHaveText('−3 μC');
  await expect(stage(page).getByTestId('coulombs-r')).toHaveText('30 cm');
  await expect(stage(page).getByTestId('coulombs-force')).toHaveText('0.59917 N');
  await expect(stage(page).getByRole('img')).toHaveAccessibleName(/相互吸引/);
  await page.getByRole('slider', { name: '动画进度' }).fill('50');
  await expect(stage(page).getByTestId('coulombs-force-on-q1')).toHaveAttribute('data-direction', '1');
  await expect(stage(page).getByTestId('coulombs-force-on-q2')).toHaveAttribute('data-direction', '-1');
});

test('电荷符号决定吸引或排斥，中心距加倍使力减为四分之一', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('slider', { name: '电荷 q₁' }).fill('2');
  await page.getByRole('slider', { name: '电荷 q₂' }).fill('3');
  await page.getByRole('slider', { name: '动画进度' }).fill('50');
  await expect(stage(page)).toHaveAttribute('data-interaction', 'repulsive');
  await expect(stage(page).getByTestId('coulombs-force-on-q1')).toHaveAttribute('data-direction', '-1');
  await expect(stage(page).getByTestId('coulombs-force-on-q2')).toHaveAttribute('data-direction', '1');
  await expect(stage(page).getByTestId('coulombs-force')).toHaveText('0.59917 N');
  await page.getByRole('slider', { name: '中心距 r' }).fill('60');
  await expect(stage(page).getByTestId('coulombs-force')).toHaveText('0.14979 N');
});

test('零电荷产生零力且不呈现受力箭头', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('slider', { name: '电荷 q₁' }).fill('0');
  await page.getByRole('slider', { name: '动画进度' }).fill('100');
  await expect(stage(page)).toHaveAttribute('data-interaction', 'neutral');
  await expect(stage(page).getByTestId('coulombs-force')).toHaveText('0 N');
  await expect(stage(page).getByRole('img')).toHaveAccessibleName(/至少一电荷为零/);
  await expect(stage(page).getByTestId('coulombs-force-on-q1')).toHaveCount(0);
});

test('320px 窄屏舞台支持键盘横向查看且页面无横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto(url);
  const s = stage(page);
  await expect(s).toHaveAttribute('aria-label', /可横向滚动/);
  await page.getByRole('slider', { name: '动画进度' }).fill('100');
  await expect(s).toHaveAttribute('data-step', '3');
  await expect(s.getByTestId('coulombs-force-on-q1')).toHaveAttribute('data-direction', '1');
  await s.focus();
  const { before, maxScrollLeft } = await s.evaluate((el) => ({ before: el.scrollLeft, maxScrollLeft: el.scrollWidth - el.clientWidth }));
  expect(maxScrollLeft).toBeGreaterThan(before);
  await page.keyboard.press('ArrowRight');
  expect(await s.evaluate((el) => el.scrollLeft)).toBe(Math.min(maxScrollLeft, before + 80));
  await expect(page.locator('body')).toHaveJSProperty('scrollWidth', await page.locator('body').evaluate((el) => el.clientWidth));
});
