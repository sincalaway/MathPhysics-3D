import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-exponential-function-growth';
const title = '指数函数增长图像';
const parameter = (page: Page) => page.getByRole('slider', { name: '底数 a（增长演示）' });

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('指数函数示意图在 Tab 顺序中不可达');
}

test('指数函数图像在进度端点与不同底数下显示正确函数值和增长说明', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /指数函数 y 等于 3 的 x 次方；当前 x -2，函数值 0\.111/);
  await expect(page.locator('.exponential-readout')).toContainText('x = -2，y = 3^-2 = 0.111');
  await progress.press('End');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /当前 x 2，函数值 9/);
  await expect(page.locator('.exponential-readout')).toContainText('100% · 到达本演示区间右端 x = 2');
  await parameter(page).press('Home');
  await expect(parameter(page)).toHaveValue('2');
  await expect(page.locator('.exponential-readout')).toContainText('a = 2（a > 1，图像递增）');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /底数 2 大于 1/);
  await parameter(page).press('End');
  await expect(parameter(page)).toHaveValue('4');
  await expect(page.locator('.exponential-readout')).toContainText('a = 4（a > 1，图像递增）');
  await expect(page.getByText(/一般数学定义：a > 0 且 a ≠ 1/)).toBeVisible();
});

test('a=4 在进度两端和 x=0 的函数值、SVG 当前点坐标及图框范围正确', async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 850 });
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const base = parameter(page);
  await base.press('End');
  await expect(base).toHaveValue('4');

  const svg = page.locator('svg[role="img"]');
  const graph = await svg.evaluate((element) => {
    const rect = element.querySelector('rect[x="44"][y="44"]');
    const point = element.querySelector('circle.graph-point');
    if (!rect || !point) throw new Error('指数函数图框或当前点缺失');
    return {
      plot: { x: Number(rect.getAttribute('x')), y: Number(rect.getAttribute('y')), width: Number(rect.getAttribute('width')), height: Number(rect.getAttribute('height')) },
      point: { cx: Number(point.getAttribute('cx')), cy: Number(point.getAttribute('cy')) },
    };
  });
  expect(graph.plot).toEqual({ x: 44, y: 44, width: 632, height: 332 });

  const expectPoint = async (progressValue: string, x: number, y: number) => {
    await progress.fill(progressValue);
    await expect.poll(() => svg.locator('circle.graph-point').evaluate((element) => ({ cx: Number(element.getAttribute('cx')), cy: Number(element.getAttribute('cy')) }))).toEqual({
      cx: 44 + ((x + 2) / 4) * 632,
      cy: 420 - 44 - (y / 20) * 332,
    });
  };

  await expectPoint('0', -2, 0.0625);
  await expect(svg).toHaveAttribute('aria-label', /当前 x -2，函数值 0\.063/);
  await expectPoint('0.5', 0, 1);
  await expect(svg).toHaveAttribute('aria-label', /当前 x 0，函数值 1/);
  await expectPoint('1', 2, 16);
  await expect(svg).toHaveAttribute('aria-label', /当前 x 2，函数值 16/);
  const point = await svg.locator('circle.graph-point').evaluate((element) => ({ cx: Number(element.getAttribute('cx')), cy: Number(element.getAttribute('cy')) }));
  expect(point.cx).toBeGreaterThanOrEqual(graph.plot.x);
  expect(point.cx).toBeLessThanOrEqual(graph.plot.x + graph.plot.width);
  expect(point.cy).toBeGreaterThanOrEqual(graph.plot.y);
  expect(point.cy).toBeLessThanOrEqual(graph.plot.y + graph.plot.height);
  await expect(base).toHaveAttribute('min', '2');
  await expect(base).toHaveAttribute('max', '4');
  await expect(base).toHaveAttribute('step', '1');
});

test('指数函数动画控件按 Tab 顺序可达且按钮、进度和参数支持键盘', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const stage = page.getByRole('region', { name: /指数函数增长图/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  const controls = [
    page.getByRole('button', { name: '播放动画' }),
    page.getByRole('button', { name: '重置动画和参数' }),
    page.getByRole('combobox', { name: '播放速度' }),
    page.getByRole('slider', { name: '动画进度' }),
    parameter(page),
  ];
  for (const control of controls) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }
  await parameter(page).press('Home');
  await page.keyboard.press('ArrowRight');
  await expect(parameter(page)).toHaveValue('3');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
});

test('指数函数播放、暂停和重置支持键盘操作并恢复默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const base = parameter(page);

  await play.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();

  await progress.press('End');
  await base.press('End');
  await page.getByRole('button', { name: '重置动画和参数' }).focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(base).toHaveValue('3');
  await expect(page.locator('.exponential-readout')).toContainText('x = -2，y = 3^-2 = 0.111');
});

test('320px 窄屏指数函数 SVG region 可用左右键横向滚动且页面不溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /指数函数增长图/ });
  await tabUntilFocused(page, stage);
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
});
