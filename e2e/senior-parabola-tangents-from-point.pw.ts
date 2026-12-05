import { expect, test, type Page } from '@playwright/test';
const url = '/#/topic/senior-parabola-tangents-from-point';
const readout = (page: Page) => page.getByTestId('parabola-tangents-point-readout');
test('给定点切线专题入口、草稿状态和专用 SVG 可访问', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '给定点作标准抛物线切线的条数与参数', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('slider', { name: 'Q 横坐标 h（演示范围）' })).toBeVisible();
  await expect(page.getByRole('img', { name: /给定点 Q/ })).toBeVisible();
});
test('p=2,Q=(−2,0) 显示两条参数为 −1,1 的切线', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('slider', { name: '动画进度' }).fill('1');
  await expect(readout(page)).toContainText('Q = (−2,0)');
  await expect(readout(page)).toContainText('2/2 条切线已显示');
  await expect(readout(page)).toContainText('t=−1');
  await expect(readout(page)).toContainText('t=1');
  await expect(page.locator('[data-testid^="parabola-tangents-point-line-"]')).toHaveCount(2);
});
test('覆盖一条、零条、顶点和两条验收状态', async ({ page }) => {
  await page.goto(url);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const p = page.getByRole('slider', { name: '正参数 p（演示范围）' });
  const h = page.getByRole('slider', { name: 'Q 横坐标 h（演示范围）' });
  const k = page.getByRole('slider', { name: 'Q 纵坐标 k（演示范围）' });
  await progress.fill('1');
  await h.fill('2'); await k.fill('4'); await expect(readout(page)).toContainText('1 条');
  await k.fill('0'); await expect(readout(page)).toContainText('0 条');
  await h.fill('0'); await expect(readout(page)).toContainText('t=0'); await expect(readout(page)).toContainText('竖直 x=0（不是水平线）');
  await h.fill('4'); await k.fill('6'); await expect(readout(page)).toContainText('t=1'); await expect(readout(page)).toContainText('t=2');
});
test('条件、来源和有限演示范围不误导数学定义域', async ({ page }) => {
  await page.goto(url);
  await expect(page.locator('.conditions-list')).toContainText('不限制数学中的 p>0、h、k 或 t∈R');
  await expect(page.locator('.conditions-list')).toContainText('不能称为水平');
  await expect(page.locator('.source-card')).toContainText('OpenStax College Algebra 2e');
});
test('首页入口可打开，390px 页面不横向溢出且滑块可用键盘操作', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const search = page.getByRole('searchbox', { name: '搜索知识点、公式或符号' });
  await search.fill('给定点作标准抛物线切线');
  await page.locator(`a.topic-card[href="#${url.slice(2)}"]`).click();
  await expect(page.getByRole('heading', { name: '给定点作标准抛物线切线的条数与参数', level: 1 })).toBeVisible();
  const slider = page.getByRole('slider', { name: 'Q 横坐标 h（演示范围）' });
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(slider).toHaveValue('-1');
  expect(await page.locator('body').evaluate((body) => body.scrollWidth)).toBeLessThanOrEqual(390);
});
