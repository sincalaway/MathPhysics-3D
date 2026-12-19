import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-motional-emf';

test('动生电动势详情页显示默认模型读数并可提交练习', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '滑动导体棒的动生电动势与楞次定律' })).toBeVisible();
  const stage = page.getByTestId('senior-motional-emf-2d');
  await expect(stage).toHaveAttribute('data-current-direction', 'counterclockwise');
  await expect(stage).toHaveAttribute('data-position-m', '0.500000');
  await expect(stage).toHaveAttribute('data-flux-wb', '-0.100000');
  await expect(stage).toHaveAttribute('data-emf-v', '0.400000');
  await expect(stage).toHaveAttribute('data-current-a', '0.100000');
  await expect(stage).toContainText('F外v=0.040 W；I²R=0.040 W');
  await expect(page.getByRole('img', { name: /B 入屏/ })).toBeVisible();
  await page.locator('#answer-senior-motional-emf-1').fill('0.4');
  await page.locator('.practice-submit').first().click();
  await expect(page.getByText('答对了')).toBeVisible();
});

test('反转磁场方向反转电流，磁力仍阻碍运动', async ({ page }) => {
  await page.goto(url);
  const stage = page.getByTestId('senior-motional-emf-2d');
  await page.getByRole('button', { name: '出屏 ⊙' }).click();
  await expect(stage).toHaveAttribute('data-current-direction', 'clockwise');
  await expect(stage).toHaveAttribute('data-force-direction', 'left');
  await expect(stage.locator('[data-testid="motional-current-arrow"]')).toHaveAttribute('data-direction', 'clockwise');
  await expect(page.getByRole('img', { name: /B 出屏/ })).toBeVisible();
  await page.getByRole('button', { name: '入屏 ⊗' }).click();
  await expect(stage).toHaveAttribute('data-current-direction', 'counterclockwise');
});

test('零磁场或静止时电流为零；进度只改变位置和磁通', async ({ page }) => {
  await page.goto(url);
  const stage = page.getByTestId('senior-motional-emf-2d');
  await page.getByRole('slider', { name: '磁场大小 B' }).fill('0');
  await expect(stage).toHaveAttribute('data-current-direction', 'none');
  await expect(stage.locator('[data-testid="motional-field-symbol"]')).toHaveCount(0);
  await expect(stage.locator('[data-testid="motional-current-arrow"]')).toHaveCount(0);
  await page.getByRole('slider', { name: '磁场大小 B' }).fill('0.5');
  await page.getByRole('slider', { name: '向右速度 v' }).fill('0');
  await expect(stage).toHaveAttribute('data-emf-v', '0.000000');
  await expect(stage.locator('[data-testid="motional-current-arrow"]')).toHaveCount(0);
  await page.getByRole('slider', { name: '向右速度 v' }).fill('2');
  await page.getByRole('slider', { name: '动画进度' }).fill('1');
  await expect(stage).toHaveAttribute('data-position-m', '2.500000');
  await expect(stage).toHaveAttribute('data-flux-wb', '-0.500000');
  await expect(stage).toHaveAttribute('data-emf-v', '0.400000');
  await expect(stage).toHaveAttribute('data-input-power-w', '0.040000');
  await expect(stage).toHaveAttribute('data-electrical-power-w', '0.040000');
});

test('390px 视口中舞台可访问并能用键盘横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  const stage = page.getByTestId('senior-motional-emf-2d');
  await expect(stage).toHaveAttribute('aria-label', /可横向滚动/);
  const dims = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dims.scrollWidth).toBeGreaterThan(dims.clientWidth);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await stage.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await expect(stage.locator('[data-testid="motional-rod"]')).toHaveCount(1);
  await expect(stage.locator('[data-testid="motional-resistor"]')).toBeVisible();
});
