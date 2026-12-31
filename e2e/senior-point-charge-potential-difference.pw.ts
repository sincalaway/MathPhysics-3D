import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-point-charge-potential-difference';
const stage = (page: import('@playwright/test').Page) => page.getByTestId('senior-point-charge-potential-difference-2d');

test('默认值展示 V_A、V_B 与明确的 ΔV_AB=V_B−V_A', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '单个点电荷产生的两点间电势差' })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(stage(page)).toHaveAttribute('data-potential-a', '89875.517923');
  await expect(stage(page)).toHaveAttribute('data-potential-b', '44937.758961');
  await expect(stage(page)).toHaveAttribute('data-delta-v', '-44937.758961');
  await expect(stage(page).getByTestId('potential-difference-delta')).toHaveText('−44937.76 V');
  await expect(stage(page).getByRole('img')).toHaveAccessibleName(/无穷远为零电势/);
});

test('负源电荷与点位顺序保留符号', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('slider', { name: '源电荷 Q' }).fill('-2');
  await page.getByRole('slider', { name: '距离 r_A' }).fill('20');
  await page.getByRole('slider', { name: '距离 r_B' }).fill('40');
  await expect(stage(page)).toHaveAttribute('data-delta-sign', 'positive');
  await expect(stage(page).getByTestId('potential-difference-delta')).toHaveText('+44937.76 V');
  await page.getByRole('slider', { name: '源电荷 Q' }).fill('2');
  await page.getByRole('slider', { name: '距离 r_A' }).fill('40');
  await page.getByRole('slider', { name: '距离 r_B' }).fill('20');
  await expect(stage(page)).toHaveAttribute('data-delta-sign', 'positive');
  await expect(stage(page).getByTestId('potential-difference-delta')).toHaveText('+44937.76 V');
});

test('Q=0 或 r_A=r_B 时显示零电势差', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('slider', { name: '源电荷 Q' }).fill('0');
  await expect(stage(page).getByTestId('potential-difference-delta')).toHaveText('0 V');
  await page.getByRole('slider', { name: '源电荷 Q' }).fill('2');
  await page.getByRole('slider', { name: '距离 r_A' }).fill('30');
  await page.getByRole('slider', { name: '距离 r_B' }).fill('30');
  await expect(stage(page).getByTestId('potential-difference-delta')).toHaveText('0 V');
});

test('三阶段和 320px 舞台内部键盘横向滚动', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto(url);
  const s = stage(page);
  await expect(s).toHaveAttribute('data-step', '1');
  await page.getByRole('slider', { name: '动画进度' }).fill('0.5');
  await expect(s).toHaveAttribute('data-step', '2');
  await page.getByRole('slider', { name: '动画进度' }).fill('100');
  await expect(s).toHaveAttribute('data-step', '3');
  await expect(s.getByTestId('point-charge-potential-difference-equation')).toBeVisible();
  await expect(s).toHaveAttribute('aria-label', /可横向滚动/);
  await s.focus();
  const { before, maxScrollLeft } = await s.evaluate((el) => ({ before: el.scrollLeft, maxScrollLeft: el.scrollWidth - el.clientWidth }));
  expect(maxScrollLeft).toBeGreaterThan(before);
  await page.keyboard.press('ArrowRight');
  expect(await s.evaluate((el) => el.scrollLeft)).toBe(Math.min(maxScrollLeft, before + 80));
  await expect(page.locator('body')).toHaveJSProperty('scrollWidth', await page.locator('body').evaluate((el) => el.clientWidth));
});
