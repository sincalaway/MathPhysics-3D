import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-exponential-function-growth';
const title = '指数函数增长与衰减图像';
const parameterGroup = (page: Page) => page.getByRole('group', { name: '底数 a（增长/衰减）' });
const choice = (page: Page, label: string) => parameterGroup(page).getByRole('button', { name: label, exact: true });

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('指数函数示意图在 Tab 顺序中不可达');
}

test('指数函数增长与衰减图像显示 y(0)=1、正值和方向分类', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /指数函数 y 等于 3 的 x 次方；当前 x -2，函数值 0\.111/);
  await expect(page.locator('.exponential-readout')).toContainText('a = 3（a > 1，图像严格递增）');
  await progress.fill('0.5');
  await expect(page.locator('.exponential-readout')).toContainText('x = 0，y = 3^0 = 1');
  await choice(page, '0.25（衰减）').click();
  await expect(page.locator('.exponential-readout')).toContainText('a = 0.25（0 < a < 1，图像严格递减）');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /底数 0\.25 在 0 与 1 之间，图像严格递减/);
  await progress.press('End');
  await expect(page.locator('.exponential-readout')).toContainText('x = 2，y = 0.25^2 ≈ 0.063');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /函数值 0\.063（约）/);
  await choice(page, '0.5（衰减）').click();
  await progress.press('Home');
  await expect(page.locator('.exponential-readout')).toContainText('x = -2，y = 0.5^-2 = 4');
  await expect(page.getByText(/x∈\[−2,2\] 只是图窗，不是定义域/)).toBeVisible();
});

test('离散底数只包含 0.25、0.5、0.75、2、3、4，不提供 a=1', async ({ page }) => {
  await page.goto(topicUrl);
  const group = parameterGroup(page);
  await expect(group.getByRole('button')).toHaveCount(6);
  await expect(group).toContainText('0.25（衰减）');
  await expect(group).toContainText('0.5（衰减）');
  await expect(group).toContainText('0.75（衰减）');
  await expect(group).toContainText('2（增长）');
  await expect(group).toContainText('3（增长）');
  await expect(group).toContainText('4（增长）');
  await expect(group).not.toContainText('1');
  await choice(page, '4（增长）').click();
  await expect(page.locator('.exponential-readout')).toContainText('a = 4（a > 1，图像严格递增）');
});

test('增长与衰减的 SVG 当前点在两端和原点坐标正确且处于图框内', async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 850 });
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const svg = page.locator('svg[role="img"]');
  const graph = await svg.evaluate((element) => {
    const rect = element.querySelector('rect[x="44"][y="44"]');
    if (!rect) throw new Error('指数函数图框缺失');
    return { x: Number(rect.getAttribute('x')), y: Number(rect.getAttribute('y')), width: Number(rect.getAttribute('width')), height: Number(rect.getAttribute('height')) };
  });
  expect(graph).toEqual({ x: 44, y: 44, width: 632, height: 332 });
  for (const [baseLabel, left, right] of [['0.25（衰减）', 16, 0.0625], ['0.5（衰减）', 4, 0.25], ['0.75（衰减）', 0.75 ** -2, 0.5625], ['4（增长）', 0.0625, 16]] as const) {
    await choice(page, baseLabel).click();
    for (const [p, x, y] of [['0', -2, left], ['0.5', 0, 1], ['1', 2, right]] as const) {
      await progress.fill(p);
      const expected = { cx: 44 + ((x + 2) / 4) * 632, cy: 376 - (y / 20) * 332 };
      await expect.poll(() => svg.locator('circle.graph-point').evaluate((element) => ({ cx: Number(element.getAttribute('cx')), cy: Number(element.getAttribute('cy')) }))).toEqual(expected);
      expect(expected.cx).toBeGreaterThanOrEqual(graph.x);
      expect(expected.cx).toBeLessThanOrEqual(graph.x + graph.width);
      expect(expected.cy).toBeGreaterThanOrEqual(graph.y);
      expect(expected.cy).toBeLessThanOrEqual(graph.y + graph.height);
    }
  }
});

test('指数函数动画控件按 Tab 顺序可达且播放、暂停、重置支持键盘', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const stage = page.getByRole('region', { name: /指数函数增长与衰减图/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  for (const control of [
    page.getByRole('button', { name: '播放动画' }),
    page.getByRole('button', { name: '重置动画和参数' }),
    page.getByRole('combobox', { name: '播放速度' }),
    page.getByRole('slider', { name: '动画进度' }),
  ]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }
  for (const label of ['0.25（衰减）', '0.5（衰减）', '0.75（衰减）', '2（增长）', '3（增长）', '4（增长）']) {
    await page.keyboard.press('Tab');
    await expect(choice(page, label)).toBeFocused();
  }
  await choice(page, '0.75（衰减）').focus();
  await page.keyboard.press('Space');
  await expect(choice(page, '0.75（衰减）')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.exponential-readout')).toContainText('a = 0.75（0 < a < 1，图像严格递减）');
  await expect(page.locator('.exponential-readout')).toContainText('x = -2，y = 0.75^-2 ≈ 1.778');
  await page.getByRole('combobox', { name: '播放速度' }).press('End');
  await expect(page.getByRole('combobox', { name: '播放速度' })).toHaveValue('2');
  await page.getByRole('button', { name: '播放动画' }).press('Enter');
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).press('Enter');
  await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
  await expect(page.locator('.exponential-readout')).toContainText('x = 2，y = 0.75^2 ≈ 0.563');
  await choice(page, '0.25（衰减）').click();
  await page.getByRole('button', { name: '重置动画和参数' }).press('Enter');
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
  await expect(choice(page, '3（增长）')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('combobox', { name: '播放速度' })).toHaveValue('1');
  await expect(page.locator('.exponential-readout')).toContainText('x = -2，y = 3^-2 ≈ 0.111');
});

test('320px 窄屏指数函数 SVG region 可用左右键横向滚动且页面不溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /指数函数增长与衰减图/ });
  await tabUntilFocused(page, stage);
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
});
