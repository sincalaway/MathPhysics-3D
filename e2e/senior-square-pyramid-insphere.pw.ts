import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-square-pyramid-insphere';
const title = '正四棱锥的内切球';

async function openTopic(page: Page): Promise<void> {
  await page.goto(topicUrl);
  await expect(page).toHaveURL(/senior-square-pyramid-insphere/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
}

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('正四棱锥内切球动画舞台在 Tab 顺序中不可达');
}

function pointToLineDistance(point: { x: number; y: number }, start: { x: number; y: number }, end: { x: number; y: number }): number {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  return Math.abs(dx * (start.y - point.y) - (start.x - point.x) * dy) / Math.hypot(dx, dy);
}

function parsePointPair(value: string | null): { x: number; y: number }[] {
  expect(value).not.toBeNull();
  return value!.trim().split(/\s+/).map((pair) => {
    const [x, y] = pair.split(',').map(Number);
    return { x, y };
  });
}

test.describe('square pyramid insphere', () => {
  test('首页入口、草稿状态、公式和默认数值可见', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
    const link = page.getByRole('link', { name: title }).first();
    await expect(link).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(/senior-square-pyramid-insphere/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('math').first()).toBeVisible();
    await expect(page.locator('.katex-error')).toHaveCount(0);
    await expect(page.getByRole('slider', { name: '底面边长 a' })).toHaveValue('6');
    await expect(page.getByRole('slider', { name: '垂直高 h' })).toHaveValue('4');
    await expect(page.getByTestId('insphere-readout')).toContainText('ℓ = √(h²+(a/2)²) = 5.00 cm');
    await expect(page.getByTestId('insphere-radius')).toContainText('r = ah/(a+2ℓ) = 1.50 cm');
    await expect(page.getByTestId('insphere-readout')).toContainText('±a/2 = ±3.00 cm（底边中点）');
  });

  test('参数上下界联动更新斜高与内切球半径', async ({ page }) => {
    await openTopic(page);
    const side = page.getByRole('slider', { name: '底面边长 a' });
    const height = page.getByRole('slider', { name: '垂直高 h' });
    await expect(side).toHaveAttribute('min', '2');
    await expect(side).toHaveAttribute('max', '10');
    await expect(height).toHaveAttribute('min', '1');
    await expect(height).toHaveAttribute('max', '10');

    await side.focus();
    await page.keyboard.press('Home');
    await expect(side).toHaveValue('2');
    await expect(page.getByTestId('insphere-readout')).toContainText('ℓ = √(h²+(a/2)²) = 4.12 cm');
    await expect(page.getByTestId('insphere-radius')).toContainText('r = ah/(a+2ℓ) = 0.78 cm');

    await height.focus();
    await page.keyboard.press('End');
    await expect(height).toHaveValue('10');
    await expect(page.getByTestId('insphere-readout')).toContainText('ℓ = √(h²+(a/2)²) = 10.05 cm');

    await side.focus();
    await page.keyboard.press('End');
    await expect(side).toHaveValue('10');
    await expect(page.getByTestId('insphere-radius')).toContainText('r = ah/(a+2ℓ) = 3.09 cm');
  });

  test('实际比例轴截面验证底边截距与内切圆对三边相切', async ({ page }) => {
    await openTopic(page);
    await page.getByRole('slider', { name: '动画进度' }).fill('1');

    const triangle = parsePointPair(await page.getByTestId('insphere-section-triangle').getAttribute('points'));
    expect(triangle).toHaveLength(3);
    const circle = await page.getByTestId('insphere-circle').evaluate((element) => ({
      x: Number(element.getAttribute('cx')),
      y: Number(element.getAttribute('cy')),
      r: Number(element.getAttribute('r')),
    }));
    expect(circle.r).toBeGreaterThan(0);
    expect(pointToLineDistance(circle, triangle[0], triangle[2])).toBeCloseTo(circle.r, 8);
    expect(pointToLineDistance(circle, triangle[0], triangle[1])).toBeCloseTo(circle.r, 8);
    expect(pointToLineDistance(circle, triangle[1], triangle[2])).toBeCloseTo(circle.r, 8);

    const intercept = await page.getByTestId('insphere-intercept').evaluate((element) => ({
      x1: Number(element.getAttribute('x1')),
      x2: Number(element.getAttribute('x2')),
    }));
    expect(intercept.x1).toBeLessThan(intercept.x2);
    const baseCenterX = (triangle[0].x + triangle[2].x) / 2;
    expect((intercept.x1 + intercept.x2) / 2).toBeCloseTo(baseCenterX, 8);
    expect(intercept.x1).toBeCloseTo(triangle[0].x, 8);
    expect(intercept.x2).toBeCloseTo(triangle[2].x, 8);
    await expect(page.getByRole('img', { name: /底边截距为 ±a\/2/ })).toBeVisible();
    await expect(page.getByTestId('insphere-left-tangent')).toBeVisible();
    await expect(page.getByTestId('insphere-right-tangent')).toBeVisible();
    await expect(page.getByRole('region', { name: /正四棱锥内切球真实比例轴截面动画/ })).toContainText('不是外接球所用的底面对角线截面');
    const radius = await page.getByTestId('insphere-radius-line').evaluate((element) => ({ x1: Number(element.getAttribute('x1')), y1: Number(element.getAttribute('y1')), x2: Number(element.getAttribute('x2')), y2: Number(element.getAttribute('y2')) }));
    expect(Math.hypot(radius.x1 - radius.x2, radius.y1 - radius.y2)).toBeCloseTo(circle.r, 8);
  });

  test('讲解进度分阶段显示，播放暂停和重置有效', async ({ page }) => {
    await openTopic(page);
    const progress = page.getByRole('slider', { name: '动画进度' });
    const intercept = page.getByTestId('insphere-intercept');
    const triangle = page.getByTestId('insphere-section-triangle');
    const circle = page.getByTestId('insphere-circle');
    const tangent = page.getByTestId('insphere-left-tangent');
    await expect(page.locator('.timeline-control')).toContainText('讲解进度');
    await expect(page.getByRole('combobox', { name: '讲解速度' })).toBeVisible();

    await progress.fill('0');
    await expect(intercept).toHaveAttribute('visibility', 'hidden');
    await expect(triangle).toHaveAttribute('visibility', 'hidden');
    await expect(circle).toHaveAttribute('visibility', 'hidden');
    await progress.fill('0.2');
    await expect(intercept).toHaveAttribute('visibility', 'visible');
    await expect(triangle).toHaveAttribute('visibility', 'hidden');
    await progress.fill('0.5');
    await expect(triangle).toHaveAttribute('visibility', 'visible');
    await expect(page.getByTestId('insphere-slant-line')).toHaveAttribute('visibility', 'visible');
    await expect(circle).toHaveAttribute('visibility', 'hidden');
    await progress.fill('0.7');
    await expect(circle).toHaveAttribute('visibility', 'visible');
    await expect(tangent).toHaveAttribute('visibility', 'hidden');
    await progress.fill('1');
    await expect(tangent).toHaveAttribute('visibility', 'visible');

    await page.getByRole('button', { name: '播放动画' }).click();
    await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
    await page.getByRole('button', { name: '暂停动画' }).click();
    await page.getByRole('button', { name: '重置动画和参数' }).click();
    await expect(progress).toHaveValue('0');
    await expect(circle).toHaveAttribute('visibility', 'hidden');
    await expect(page.getByRole('slider', { name: '底面边长 a' })).toHaveValue('6');
    await expect(page.getByRole('slider', { name: '垂直高 h' })).toHaveValue('4');
  });

  test('320px 与 390px 窄屏无页面溢出，舞台可横移且控件可达', async ({ page }) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 850 });
      await openTopic(page);
      expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
      const stage = page.getByRole('region', { name: /正四棱锥内切球真实比例轴截面动画/ });
      await tabUntilFocused(page, stage);
      await expect(stage).toBeFocused();
      await expect(stage).toHaveCSS('outline-style', 'solid');
      const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
      expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
      await page.keyboard.press('ArrowRight');
      await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
      await page.keyboard.press('ArrowLeft');
      await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);

      const progress = page.getByRole('slider', { name: '动画进度' });
      await progress.focus();
      await page.keyboard.press('End');
      await expect(progress).toHaveValue('1');
      await page.getByRole('button', { name: '重置动画和参数' }).focus();
      await page.keyboard.press('Enter');
      await expect(progress).toHaveValue('0');
    }
  });
});
