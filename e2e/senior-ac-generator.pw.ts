import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-ac-generator';

test('交流发电机详情页显示来源、默认值并可提交练习', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '旋转线圈交流发电机：磁通与感应电动势' })).toBeVisible();
  const stage = page.getByTestId('senior-ac-generator-2d');
  await expect(stage).toHaveAttribute('data-frequency-hz', '1.591549');
  await expect(stage).toHaveAttribute('data-period-s', '0.628319');
  await expect(stage).toHaveAttribute('data-flux-wb', '0.010000');
  await expect(stage).toHaveAttribute('data-emf-peak-v', '2.000000');
  await expect(page.getByRole('img', { name: /理想交流发电机/ })).toBeVisible();
  await page.locator('#answer-senior-ac-generator-1').fill('2');
  await page.locator('.practice-submit').first().click();
  await expect(page.getByText('答对了')).toBeVisible();
});

test('四分之一周期时磁通为零且电动势、电流达正峰值', async ({ page }) => {
  await page.goto(url);
  const stage = page.getByTestId('senior-ac-generator-2d');
  await page.getByRole('slider', { name: '动画进度' }).fill('0.25');
  await expect(stage).toHaveAttribute('data-flux-wb', '0.000000');
  await expect(stage).toHaveAttribute('data-emf-v', '2.000000');
  await expect(stage).toHaveAttribute('data-current-a', '0.400000');
  await expect(stage).toHaveAttribute('data-current-direction', 'positive');
});

test('反向半周电动势与负载电流均反号', async ({ page }) => {
  await page.goto(url);
  const stage = page.getByTestId('senior-ac-generator-2d');
  await page.getByRole('slider', { name: '动画进度' }).fill('0.75');
  await expect(stage).toHaveAttribute('data-flux-wb', '0.000000');
  await expect(stage).toHaveAttribute('data-emf-v', '-2.000000');
  await expect(stage).toHaveAttribute('data-current-a', '-0.400000');
  await expect(stage).toHaveAttribute('data-current-direction', 'negative');
});

test('零角速度无周期和时间映射，零磁场无感应', async ({ page }) => {
  await page.goto(url);
  const stage = page.getByTestId('senior-ac-generator-2d');
  await page.getByRole('slider', { name: '角速度 ω' }).fill('0');
  await expect(stage).toHaveAttribute('data-period-s', 'none');
  await expect(stage).toHaveAttribute('data-time-s', 'none');
  await expect(stage).toHaveAttribute('data-angle-rad', '0.000000');
  await expect(stage).toHaveAttribute('data-emf-v', '0.000000');
  await expect(page.getByText('静止线圈磁通 Φ=0.0100 Wb')).toBeVisible();
  await expect(page.getByText('静止时电动势 ε=0 V')).toBeVisible();
  await expect(page.getByText('无周期', { exact: true })).toBeVisible();
  await page.getByRole('slider', { name: '角速度 ω' }).fill('10');
  await page.getByRole('slider', { name: '磁场大小 B' }).fill('0');
  await expect(stage).toHaveAttribute('data-flux-wb', '0.000000');
  await expect(stage).toHaveAttribute('data-current-direction', 'none');
});

test('390px视口中动画可访问并可用键盘横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  const stage = page.getByTestId('senior-ac-generator-2d');
  await expect(stage).toHaveAttribute('aria-label', /可横向滚动/);
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await stage.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await expect(stage.locator('[data-testid="ac-generator-coil"]')).toBeVisible();
});
