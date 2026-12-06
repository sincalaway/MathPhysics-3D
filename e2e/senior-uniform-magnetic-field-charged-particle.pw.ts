import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-uniform-magnetic-field-charged-particle';

test('带电粒子默认读数、四分之一周期与练习', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '带电粒子速度垂直匀强磁场的二维匀速圆周运动' })).toBeVisible();
  await expect(page.getByRole('img', { name: /带电粒子垂直匀强磁场二维匀速圆周运动.*顺时针/ })).toBeVisible();
  await page.getByRole('slider', { name: '动画进度' }).fill('0.25');
  await expect(page.getByTestId('uniform-magnetic-field-particle-2d')).toHaveAttribute('data-quarter-time', '1.570796');
  await expect(page.getByText('磁力不做功', { exact: false }).first()).toBeVisible();
  const answer = page.locator('#answer-senior-uniform-magnetic-field-charged-particle-1');
  await answer.fill('1.5708'); await page.locator('.practice-submit').first().click();
  await expect(page.getByText('答对了')).toBeVisible();
});

test('反转电荷或磁场方向会反转旋向', async ({ page }) => {
  await page.goto(url);
  const stage = page.getByTestId('uniform-magnetic-field-particle-2d');
  await expect(stage).toHaveAttribute('data-rotation', 'clockwise');
  await page.getByRole('button', { name: '负电荷' }).click();
  await expect(stage).toHaveAttribute('data-rotation', 'counterclockwise');
  await page.getByRole('button', { name: '出屏 ⊙' }).click();
  await page.getByRole('button', { name: '入屏 ⊗' }).click();
  await expect(stage).toHaveAttribute('data-rotation', 'clockwise');
  await expect(stage.locator('[data-direction="in"] .particle-field-cross')).toHaveCount(16);
  await expect(stage.locator('.particle-field-center')).toHaveCount(0);
});

test('质量和速率滑块联动实际半径、周期、动能与磁力', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('slider', { name: '质量 m' }).fill('2');
  await page.getByRole('slider', { name: '速率 v' }).fill('6');
  const stage = page.getByTestId('uniform-magnetic-field-particle-2d');
  await expect(stage).toContainText('r=mv/(|q|B)=12.00 m');
  await expect(stage).toContainText('T=2πm/(|q|B)=12.57 s');
  await expect(stage).toContainText('6.000 N');
  await expect(stage).toContainText('36.00 J');
});

test('窄屏可访问且轨道区域可横向滚动，重置恢复默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto(url);
  const stage = page.getByTestId('uniform-magnetic-field-particle-2d');
  const dims = await stage.evaluate((el) => ({ clientWidth: el.clientWidth, scrollWidth: el.scrollWidth }));
  expect(dims.scrollWidth).toBeGreaterThan(dims.clientWidth);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await stage.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  await page.getByRole('button', { name: '负电荷' }).click(); await expect(stage).toHaveAttribute('data-rotation', 'counterclockwise');
  await page.getByRole('button', { name: '重置动画和参数' }).click(); await expect(stage).toHaveAttribute('data-rotation', 'clockwise');
});
