import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-two-point-charge-electric-potential-superposition';
const stage = (page: import('@playwright/test').Page) => page.getByTestId('senior-two-point-charge-electric-potential-superposition-2d');

test('默认参数展示两项带符号电势及标量合电势', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '同一直线上两个点电荷的标量电势叠加' })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(stage(page).getByTestId('two-point-potential-v1')).toHaveText('89875.52 V');
  await expect(stage(page).getByTestId('two-point-potential-v2')).toHaveText('−22468.88 V');
  await expect(stage(page).getByTestId('two-point-total-potential')).toHaveText('67406.64 V');
  await expect(stage(page).getByRole('img')).toHaveAccessibleName(/电势是标量/);
});

test('等量异号源在中点的带符号电势抵消为零', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('slider', { name: '源电荷 q₁' }).fill('1');
  await page.getByRole('slider', { name: '源电荷 q₂' }).fill('-1');
  await page.getByRole('slider', { name: 'q₁ 到场点距离 r₁' }).fill('30');
  await page.getByRole('slider', { name: '场点到 q₂ 距离 r₂' }).fill('30');
  await expect(stage(page)).toHaveAttribute('data-total-potential', '0');
  await expect(stage(page).getByTestId('two-point-total-potential')).toHaveText('0 V');
  await page.getByRole('slider', { name: '动画进度' }).fill('100');
  await expect(page.getByText(/零电势表示代数抵消，不据此推定电场为零/)).toBeVisible();
});

test('进度依次显示位置、单源电势和总电势公式', async ({ page }) => {
  await page.goto(url);
  await expect(stage(page)).toHaveAttribute('data-step', '1');
  await expect(stage(page).getByTestId('two-point-potential-sum-equation')).toHaveCount(0);
  await page.getByRole('slider', { name: '动画进度' }).fill('0.5');
  await expect(stage(page)).toHaveAttribute('data-step', '2');
  await expect(stage(page).getByText(/V₁=kₑq₁\/r₁/)).toBeVisible();
  await page.getByRole('slider', { name: '动画进度' }).fill('100');
  await expect(stage(page)).toHaveAttribute('data-step', '3');
  await expect(stage(page).getByTestId('two-point-potential-sum-equation')).toBeVisible();
});

test('320px 窄屏允许舞台内部键盘横向查看且页面不横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto(url);
  const s = stage(page);
  await expect(s).toHaveAttribute('aria-label', /可横向滚动/);
  await page.getByRole('slider', { name: '动画进度' }).fill('100');
  await expect(s.getByTestId('two-point-total-potential')).toBeVisible();
  await s.focus();
  const { before, maxScrollLeft } = await s.evaluate((el) => ({ before: el.scrollLeft, maxScrollLeft: el.scrollWidth - el.clientWidth }));
  expect(maxScrollLeft).toBeGreaterThan(before);
  await page.keyboard.press('ArrowRight');
  expect(await s.evaluate((el) => el.scrollLeft)).toBe(Math.min(maxScrollLeft, before + 80));
  await expect(page.locator('body')).toHaveJSProperty('scrollWidth', await page.locator('body').evaluate((el) => el.clientWidth));
});
