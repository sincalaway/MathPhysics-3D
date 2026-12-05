import { test, expect, type Page } from '@playwright/test';

const url = '/#/topic/senior-parabola-normals-from-point';
const readout = (page: Page) => page.getByTestId('parabola-normals-point-readout');

test('给定点法线专题入口、范围控件和可访问图形', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '给定平面点作抛物线的法线', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('slider', { name: 'Q 横坐标 h（演示范围）' })).toHaveAttribute('min', '-4');
  await expect(page.getByRole('slider', { name: '动画进度' })).toBeVisible();
  await expect(page.getByRole('img', { name: /给定点 Q/ })).toBeVisible();
});

test('p=3,Q=(9,0) 随进度展示三条不同法线', async ({ page }) => {
  await page.goto(url);
  await expect(readout(page)).toContainText('Q = (9,0)');
  await expect(readout(page)).toContainText('0/3 条法线已显示');
  await expect(page.locator('[data-testid^="parabola-normals-point-line-"]')).toHaveCount(0);
  await page.getByRole('slider', { name: '动画进度' }).fill('1');
  await expect(readout(page)).toContainText('3/3 条法线已显示');
  await expect(readout(page)).toContainText('3 条；三次方程根的代数重数总计 3（含复根）');
  await expect(page.locator('[data-testid^="parabola-normals-point-line-"]')).toHaveCount(3);
});

test('三重根和双根边界不混淆条数', async ({ page }) => {
  await page.goto(url);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const p = page.getByRole('slider', { name: '正参数 p（演示范围）' });
  const h = page.getByRole('slider', { name: 'Q 横坐标 h（演示范围）' });
  const k = page.getByRole('slider', { name: 'Q 纵坐标 k（演示范围）' });
  await p.fill('3'); await h.fill('6'); await k.fill('0'); await progress.fill('1');
  await expect(readout(page)).toContainText('1 条；三次方程根的代数重数总计 3（含复根）');
  await p.fill('1'); await h.fill('5'); await k.fill('2');
  await expect(readout(page)).toContainText('2 条；三次方程根的代数重数总计 3（含复根）');
  await expect(readout(page)).toContainText('（2重）');
});
