import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-two-point-charge-electric-field-superposition';
const stage = (page: import('@playwright/test').Page) => page.getByTestId('senior-two-point-charge-electric-field-superposition-2d');

test('默认参数展示 q1、q2 各自贡献及带符号合场', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '同一直线上两个点电荷的电场叠加' })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(stage(page).getByTestId('two-point-charge-e1')).toHaveText('449377.59 N/C');
  await expect(stage(page).getByTestId('two-point-charge-e2')).toHaveText('−56172.2 N/C');
  await expect(stage(page).getByTestId('two-point-charge-net-field')).toHaveText('393205.39 N/C');
  await expect(stage(page).getByTestId('two-point-charge-net-direction')).toHaveText('向右（沿 +x）');
  await expect(stage(page).getByRole('img')).toHaveAccessibleName(/场点 P 在两者之间/);
});

test('改动电荷符号后验证等量同号相消和等量异号同向叠加', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('slider', { name: '源电荷 q₁' }).fill('1');
  await page.getByRole('slider', { name: '源电荷 q₂' }).fill('1');
  await page.getByRole('slider', { name: 'q₁ 到场点距离 r₁' }).fill('30');
  await page.getByRole('slider', { name: '场点到 q₂ 距离 r₂' }).fill('30');
  await expect(stage(page)).toHaveAttribute('data-direction', '0');
  await expect(stage(page).getByTestId('two-point-charge-net-field')).toHaveText('0 N/C');
  await expect(stage(page).getByTestId('two-point-charge-net-direction')).toHaveText('方向无定义（合场为零）');
  await page.getByRole('slider', { name: '动画进度' }).fill('100');
  await expect(stage(page).getByTestId('two-point-charge-net-vector')).toHaveCount(0);

  await page.getByRole('slider', { name: '源电荷 q₂' }).fill('-1');
  await expect(stage(page)).toHaveAttribute('data-direction', '1');
  await expect(stage(page).getByTestId('two-point-charge-e1')).toHaveText('99861.69 N/C');
  await expect(stage(page).getByTestId('two-point-charge-e2')).toHaveText('99861.69 N/C');
  await expect(stage(page).getByTestId('two-point-charge-net-field')).toHaveText('199723.37 N/C');
});

test('进度按三步显示两源分量与合场矢量', async ({ page }) => {
  await page.goto(url);
  await expect(stage(page)).toHaveAttribute('data-step', '1');
  await expect(stage(page).getByTestId('two-point-charge-e1-vector')).toHaveCount(0);
  await page.getByRole('slider', { name: '动画进度' }).fill('0.5');
  await expect(stage(page)).toHaveAttribute('data-step', '2');
  await expect(stage(page).getByTestId('two-point-charge-e1-vector')).toHaveAttribute('data-direction', '1');
  await expect(stage(page).getByTestId('two-point-charge-e2-vector')).toHaveAttribute('data-direction', '-1');
  await page.getByRole('slider', { name: '动画进度' }).fill('100');
  await expect(stage(page)).toHaveAttribute('data-step', '3');
  await expect(stage(page).getByTestId('two-point-charge-net-vector')).toHaveAttribute('data-direction', '1');
  await expect(stage(page).getByText(/Eₓ=E₁ₓ\+E₂ₓ/)).toBeVisible();
});

test('320px 窄屏允许舞台内部键盘横向查看且页面不横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto(url);
  const s = stage(page);
  await expect(s).toHaveAttribute('aria-label', /可横向滚动/);
  await page.getByRole('slider', { name: '动画进度' }).fill('100');
  await expect(s.getByTestId('two-point-charge-net-vector')).toHaveCount(1);
  await s.focus();
  const { before, maxScrollLeft } = await s.evaluate((el) => ({ before: el.scrollLeft, maxScrollLeft: el.scrollWidth - el.clientWidth }));
  expect(maxScrollLeft).toBeGreaterThan(before);
  await page.keyboard.press('ArrowRight');
  expect(await s.evaluate((el) => el.scrollLeft)).toBe(Math.min(maxScrollLeft, before + 80));
  await expect(page.locator('body')).toHaveJSProperty('scrollWidth', await page.locator('body').evaluate((el) => el.clientWidth));
});
