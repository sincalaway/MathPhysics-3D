import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const url = '/#/topic/senior-square-pyramid-parallel-section';
const title = '正四棱锥平行底面的正方形截面边长与面积';
async function open(page: Page) {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
}
async function tabUntilFocused(page: Page, target: Locator) {
  for (let n = 0; n < 120; n += 1) {
    if (await target.evaluate(el => el === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('截面舞台在 Tab 顺序中不可达');
}
function points(raw: string | null) {
  expect(raw).not.toBeNull();
  return raw!.trim().split(/\s+/).map(pair => {
    const [x, y] = pair.split(',').map(Number);
    return { x, y };
  });
}

test.describe('正四棱锥平行底面的截面', () => {
  test('首页入口、草稿状态、公式和初始值', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
    await page.getByRole('link', { name: title }).first().click();
    await expect(page).toHaveURL(/senior-square-pyramid-parallel-section/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('math').first()).toBeVisible();
    await expect(page.locator('.katex-error')).toHaveCount(0);
    await expect(page.getByRole('slider', { name: '底面边长 a' })).toHaveValue('6');
    await expect(page.getByRole('slider', { name: '垂直高 h' })).toHaveValue('4');
    await expect(page.getByTestId('section-z')).toContainText('0.00 cm');
    await expect(page.getByTestId('section-side')).toContainText('6.00 cm');
    await expect(page.getByTestId('section-area')).toContainText('36.00 cm²');
  });
  test('中间高度及参数调整同步边长和面积', async ({ page }) => {
    await open(page);
    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.fill('0.25');
    await expect(page.getByTestId('section-z')).toContainText('1.00 cm');
    await expect(page.getByTestId('section-side')).toContainText('4.50 cm');
    await expect(page.getByTestId('section-area')).toContainText('20.25 cm²');
    await progress.fill('0.5');
    await expect(page.getByTestId('section-z')).toContainText('2.00 cm');
    await expect(page.getByTestId('section-side')).toContainText('3.00 cm');
    await expect(page.getByTestId('section-area')).toContainText('9.00 cm²');
    await page.getByRole('slider', { name: '底面边长 a' }).fill('10');
    await page.getByRole('slider', { name: '垂直高 h' }).fill('8');
    await expect(page.getByTestId('section-z')).toContainText('4.00 cm');
    await expect(page.getByTestId('section-side')).toContainText('5.00 cm');
    await expect(page.getByTestId('section-area')).toContainText('25.00 cm²');
  });
  test('几何投影的截面顶点随相似比准确收缩', async ({ page }) => {
    await open(page);
    await page.getByRole('slider', { name: '动画进度' }).fill('0.5');
    const base = points(await page.getByTestId('section-pyramid-base').getAttribute('points'));
    const section = points(await page.getByTestId('parallel-square-section').getAttribute('points'));
    const heightLine = await page.getByTestId('section-height-line').evaluate(el => ({ x: Number(el.getAttribute('x1')) - 45, y: Number(el.getAttribute('y1')) }));
    expect(base).toHaveLength(4);
    expect(section).toHaveLength(4);
    for (let i = 0; i < 4; i += 1) {
      expect(section[i].x).toBeCloseTo((base[i].x + heightLine.x) / 2, 8);
      expect(section[i].y).toBeCloseTo((base[i].y + heightLine.y) / 2, 8);
    }
    await expect(page.getByRole('img', { name: /z 是距底面垂直高度/ })).toBeVisible();
  });
  test('端点退化、讲解控制与重置有效', async ({ page }) => {
    await open(page);
    const progress = page.getByRole('slider', { name: '动画进度' });
    await expect(page.locator('.timeline-control')).toContainText('讲解进度');
    await expect(page.getByRole('combobox', { name: '讲解速度' })).toBeVisible();
    await progress.fill('1');
    await expect(page.getByTestId('section-z')).toContainText('4.00 cm');
    await expect(page.getByTestId('section-area')).toContainText('0.00 cm²');
    await expect(page.getByTestId('parallel-square-section')).toHaveCount(0);
    await expect(page.getByTestId('section-apex-point')).toBeVisible();
    await expect(page.getByRole('region', { name: /正四棱锥平行底面正方形截面动画/ })).toContainText('截面退化为顶点');
    await page.getByRole('button', { name: '播放动画' }).click();
    await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
    await page.getByRole('button', { name: '暂停动画' }).click();
    await page.getByRole('button', { name: '重置动画和参数' }).click();
    await expect(progress).toHaveValue('0');
    await expect(page.getByTestId('section-area')).toContainText('36.00 cm²');
  });
  test('320px 与 390px 模拟窄屏可键盘横移和操作', async ({ page }) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 850 });
      await open(page);
      expect(await page.locator('body').evaluate(el => el.scrollWidth)).toBeLessThanOrEqual(width);
      const stage = page.getByRole('region', { name: /正四棱锥平行底面正方形截面动画/ });
      await tabUntilFocused(page, stage);
      await expect(stage).toBeFocused();
      await expect(stage).toHaveCSS('outline-style', 'solid');
      const d = await stage.evaluate(el => ({ clientWidth: el.clientWidth, scrollWidth: el.scrollWidth }));
      expect(d.scrollWidth).toBeGreaterThan(d.clientWidth);
      await page.keyboard.press('ArrowRight');
      await expect.poll(() => stage.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
      await page.keyboard.press('ArrowLeft');
      await expect.poll(() => stage.evaluate(el => el.scrollLeft)).toBe(0);
      await page.getByRole('slider', { name: '动画进度' }).focus();
      await page.keyboard.press('End');
      await expect(page.getByTestId('section-area')).toContainText('0.00 cm²');
    }
  });
});
