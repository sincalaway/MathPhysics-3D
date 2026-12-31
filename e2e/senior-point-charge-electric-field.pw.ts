import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-point-charge-electric-field';
const stage = (page: import('@playwright/test').Page) => page.getByTestId('senior-point-charge-electric-field-2d');

test('默认点电荷场强、正试探电荷方向和草稿状态', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '单个点电荷的电场：场强与方向' })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(stage(page).getByTestId('point-charge-field-q')).toHaveText('+2 μC');
  await expect(stage(page).getByTestId('point-charge-field-r')).toHaveText('30 cm');
  await expect(stage(page).getByTestId('point-charge-field-magnitude')).toHaveText('199723.37 N/C');
  await expect(stage(page).getByTestId('point-charge-field-direction')).toHaveText('径向向外');
  await expect(stage(page).getByRole('img')).toHaveAccessibleName(/径向向外/);
});

test('源电荷符号反转方向，场点距离加倍使场强降为四分之一', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('slider', { name: '源电荷 Q' }).fill('-2');
  await page.getByRole('slider', { name: '动画进度' }).fill('50');
  await expect(stage(page)).toHaveAttribute('data-direction', 'inward');
  await expect(stage(page).getByTestId('point-charge-field-vector')).toHaveAttribute('data-direction', '-1');
  await expect(stage(page).getByTestId('point-charge-field-magnitude')).toHaveText('199723.37 N/C');
  await page.getByRole('slider', { name: '场点距离 r' }).fill('60');
  await expect(stage(page).getByTestId('point-charge-field-magnitude')).toHaveText('49930.84 N/C');
});

test('零源电荷时场强为零且没有带方向的场矢量', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('slider', { name: '源电荷 Q' }).fill('0');
  await page.getByRole('slider', { name: '动画进度' }).fill('100');
  await expect(stage(page)).toHaveAttribute('data-direction', 'undefined');
  await expect(stage(page).getByTestId('point-charge-field-magnitude')).toHaveText('0 N/C');
  await expect(stage(page).getByTestId('point-charge-field-direction')).toHaveText('方向无定义');
  await expect(stage(page).getByTestId('point-charge-field-vector')).toHaveCount(0);
});

test('320px 窄屏舞台支持键盘横向查看且页面无横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto(url);
  const s = stage(page);
  await expect(s).toHaveAttribute('aria-label', /可横向滚动/);
  await page.getByRole('slider', { name: '动画进度' }).fill('100');
  await expect(s).toHaveAttribute('data-step', '3');
  await expect(s.getByText(/r 加倍，E 变为 ¼/)).toBeVisible();
  await s.focus();
  const { before, maxScrollLeft } = await s.evaluate((el) => ({ before: el.scrollLeft, maxScrollLeft: el.scrollWidth - el.clientWidth }));
  expect(maxScrollLeft).toBeGreaterThan(before);
  await page.keyboard.press('ArrowRight');
  expect(await s.evaluate((el) => el.scrollLeft)).toBe(Math.min(maxScrollLeft, before + 80));
  await expect(page.locator('body')).toHaveJSProperty('scrollWidth', await page.locator('body').evaluate((el) => el.clientWidth));
});
