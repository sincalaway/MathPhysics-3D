import { expect, test, type Locator, type Page } from '@playwright/test';
const topicUrl = '/#/topic/senior-square-pyramid-circumsphere';
const title = '正四棱锥的外接球';
async function openTopic(page: Page): Promise<void> {
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
}
async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('外接球动画舞台在 Tab 顺序中不可达');
}
test.describe('square pyramid circumsphere', () => {
  test('首页入口、草稿状态、KaTeX 公式和默认值', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const link = page.getByRole('link', { name: title }).first();
    await expect(link).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(/senior-square-pyramid-circumsphere/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('math').first()).toBeVisible();
    await expect(page.locator('.katex-error')).toHaveCount(0);
    await expect(page.getByTestId('circumsphere-center')).toContainText('-0.25 cm（在底面下方）');
    await expect(page.getByTestId('circumsphere-radius')).toContainText('4.25 cm');
  });
  test('参数上下界联动，球心可在底面下方或上方', async ({ page }) => {
    await openTopic(page);
    const side = page.getByRole('slider', { name: '底面边长 a' });
    const height = page.getByRole('slider', { name: '垂直高 h' });
    await expect(side).toHaveValue('6');
    await expect(height).toHaveValue('4');
    await side.focus(); await page.keyboard.press('End');
    await height.focus(); await page.keyboard.press('Home');
    await expect(page.getByTestId('circumsphere-center')).toContainText('-24.50 cm（在底面下方）');
    await expect(page.getByTestId('circumsphere-radius')).toContainText('25.50 cm');
    await side.focus(); await page.keyboard.press('Home');
    await height.focus(); await page.keyboard.press('End');
    await expect(page.getByTestId('circumsphere-center')).toContainText('4.90 cm（在底面上方）');
    await expect(page.getByTestId('circumsphere-radius')).toContainText('5.10 cm');
  });
  test('实际比例的轴截面圆经过锥顶与对角线端点', async ({ page }) => {
    await openTopic(page);
    await page.getByRole('slider', { name: '动画进度' }).fill('1');
    const circle = await page.getByTestId('circumsphere-circle').evaluate((el) => ({ x: Number(el.getAttribute('cx')), y: Number(el.getAttribute('cy')), r: Number(el.getAttribute('r')) }));
    const points = await page.getByTestId('circumsphere-section-triangle').getAttribute('points');
    expect(points).not.toBeNull();
    for (const pair of points!.split(' ')) {
      const [x, y] = pair.split(',').map(Number);
      expect(Math.hypot(x - circle.x, y - circle.y)).toBeCloseTo(circle.r, 8);
    }
    await expect(page.getByRole('img', { name: /底面两个角截距为 ±a\/√2/ })).toBeVisible();
    await expect(page.getByRole('region', { name: /真实比例轴截面动画/ })).toContainText('不是实际运动或体积变化');
  });
  test('讲解进度分阶段显示、播放暂停和重置有效', async ({ page }) => {
    await openTopic(page);
    const progress = page.getByRole('slider', { name: '动画进度' });
    const circle = page.getByTestId('circumsphere-circle');
    const triangle = page.getByTestId('circumsphere-section-triangle');
    await progress.fill('0');
    await expect(triangle).toBeHidden(); await expect(circle).toBeHidden();
    await progress.fill('0.5');
    await expect(triangle).toBeVisible(); await expect(circle).toBeHidden();
    await progress.fill('1');
    await expect(circle).toBeVisible(); await expect(page.getByTestId('circumsphere-radius-line')).toHaveAttribute('visibility', 'visible');
    await page.getByRole('button', { name: '播放动画' }).click();
    await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
    await page.getByRole('button', { name: '暂停动画' }).click();
    await page.getByRole('button', { name: '重置动画和参数' }).click();
    await expect(progress).toHaveValue('0');
    await expect(circle).toBeHidden();
    await expect(page.getByRole('slider', { name: '底面边长 a' })).toHaveValue('6');
    await expect(page.getByRole('slider', { name: '垂直高 h' })).toHaveValue('4');
  });
  test('320px 与 390px 窄视口没有页面溢出，舞台键盘可横移', async ({ page }) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 850 });
      await openTopic(page);
      expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
      const stage = page.getByRole('region', { name: /正四棱锥外接球真实比例轴截面动画/ });
      await tabUntilFocused(page, stage);
      await expect(stage).toBeFocused();
      const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
      expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
      await page.keyboard.press('ArrowRight');
      await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
      await page.keyboard.press('ArrowLeft');
      await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
      const progress = page.getByRole('slider', { name: '动画进度' });
      await progress.focus(); await page.keyboard.press('End');
      await expect(progress).toHaveValue('1');
    }
  });
});
