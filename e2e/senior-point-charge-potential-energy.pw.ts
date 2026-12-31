import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-point-charge-electric-potential-energy';
const stage = (page: import('@playwright/test').Page) => page.getByTestId('senior-point-charge-potential-energy-2d');

test('默认参数展示源电势、相互作用电势能与无穷远零点', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '点电荷的电势与电势能' })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(stage(page)).toHaveAttribute('data-potential-v', '59917.011949');
  await expect(stage(page)).toHaveAttribute('data-potential-energy-j', '0.059917012');
  await expect(stage(page).getByTestId('point-charge-potential-v')).toHaveText('V=+59917.01 V');
  await expect(stage(page).getByTestId('point-charge-potential-u')).toHaveText('U=+0.059917 J');
  await expect(stage(page).getByRole('img')).toHaveAccessibleName(/无穷远处取零/);
});

test('区分源电荷电势符号和 Qq 决定的电势能符号', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('slider', { name: '源电荷 Q' }).fill('-3');
  await page.getByRole('slider', { name: '试探电荷 q' }).fill('1');
  await page.getByRole('slider', { name: '距离 r' }).fill('20');
  await expect(stage(page)).toHaveAttribute('data-potential-sign', 'negative');
  await expect(stage(page)).toHaveAttribute('data-energy-sign', 'negative');
  await expect(stage(page).getByTestId('point-charge-potential-v')).toHaveText('V=−134813.28 V');
  await expect(stage(page).getByTestId('point-charge-potential-u')).toHaveText('U=−0.134813 J');

  await page.getByRole('slider', { name: '源电荷 Q' }).fill('2');
  await page.getByRole('slider', { name: '试探电荷 q' }).fill('-1');
  await page.getByRole('slider', { name: '距离 r' }).fill('30');
  await expect(stage(page)).toHaveAttribute('data-potential-sign', 'positive');
  await expect(stage(page)).toHaveAttribute('data-energy-sign', 'negative');
  await expect(stage(page).getByTestId('point-charge-potential-v')).toHaveText('V=+59917.01 V');
  await expect(stage(page).getByTestId('point-charge-potential-u')).toHaveText('U=−0.059917 J');
});

test('距离加倍时 V 和 U 减半，q 为零时仅 U 为零', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('slider', { name: '距离 r' }).fill('60');
  await expect(stage(page)).toHaveAttribute('data-potential-v', '29958.505974');
  await expect(stage(page)).toHaveAttribute('data-potential-energy-j', '0.029958506');
  await page.getByRole('slider', { name: '试探电荷 q' }).fill('0');
  await expect(stage(page)).toHaveAttribute('data-potential-sign', 'positive');
  await expect(stage(page)).toHaveAttribute('data-energy-sign', 'zero');
  await expect(stage(page).getByTestId('point-charge-potential-u')).toHaveText('U=0 J');
});

test('三阶段说明公式关系，320px下舞台可键盘横向查看且页面不溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto(url);
  const s = stage(page);
  await expect(s).toHaveAttribute('data-step', '1');
  await page.getByRole('slider', { name: '动画进度' }).fill('0.5');
  await expect(s).toHaveAttribute('data-step', '2');
  await expect(s.getByText(/V\(r\)=kₑQ\/r/)).toBeVisible();
  await page.getByRole('slider', { name: '动画进度' }).fill('100');
  await expect(s).toHaveAttribute('data-step', '3');
  await expect(s.getByText(/步骤 3\/3：计算/)).toBeVisible();
  await expect(s).toHaveAttribute('aria-label', /可横向滚动/);
  await s.focus();
  const { before, maxScrollLeft } = await s.evaluate((el) => ({ before: el.scrollLeft, maxScrollLeft: el.scrollWidth - el.clientWidth }));
  expect(maxScrollLeft).toBeGreaterThan(before);
  await page.keyboard.press('ArrowRight');
  expect(await s.evaluate((el) => el.scrollLeft)).toBe(Math.min(maxScrollLeft, before + 80));
  await expect(page.locator('body')).toHaveJSProperty('scrollWidth', await page.locator('body').evaluate((el) => el.clientWidth));
});
