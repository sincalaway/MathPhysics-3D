import { expect, test } from '@playwright/test';

const topicUrl = '/#/topic/senior-work-energy-theorem';

test('功—能定理专题展示公式、位移进度和默认读数并可用滑块交互', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '功—能定理：净功改变动能' })).toBeVisible();
  await expect(page.getByText('位移进度', { exact: true })).toBeVisible();
  const progress = page.getByRole('slider', { name: '位移进度' });
  await progress.press('End');
  await expect(progress).toHaveAttribute('aria-valuetext', '100%；请求位移 4.00 米；实际位移 4.00 米');
  await expect(page.getByRole('img', { name: /当前实际位移 4\.00 米（请求位移 4\.00 米），净功 \+24\.00 焦耳.*当前动能 28\.00 焦耳/ })).toBeVisible();
  await expect(page.getByTestId('work-energy-readouts').getByText('Wₙₑₜ=K−Kᵢ')).toBeVisible();
  const force = page.getByRole('slider', { name: /恒合力/ });
  await force.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(force).toHaveValue('5');
  await expect(page.getByText('+20.00 J').first()).toBeVisible();
});

test('负功在停止处截断，柱颜色清楚且零动能边界没有裁切或文字重叠', async ({ page }) => {
  await page.goto(topicUrl);
  const force = page.getByRole('slider', { name: /恒合力/ });
  const progress = page.getByRole('slider', { name: '位移进度' });
  await force.fill('-10');
  await progress.press('End');
  const stage = page.getByRole('region', { name: /功—能定理示意图/ });
  await expect(progress).toHaveAttribute('aria-valuetext', '100%；请求位移 4.00 米；实际位移 0.40 米；已停止');
  await expect(stage).toHaveAttribute('data-force-direction', 'left');
  await expect(stage).toHaveAttribute('data-stopped', 'true');
  await expect(stage).toHaveAttribute('data-requested-displacement', '4.00');
  await expect(stage).toHaveAttribute('data-actual-displacement', '0.40');
  await expect(stage).toHaveAttribute('data-work-j', '-4.00');
  await expect(stage).toHaveAttribute('data-kinetic-energy-j', '0.00');
  await expect(stage).toHaveAttribute('data-speed-ms', '0.00');
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', /当前实际位移 0\.40 米（请求位移 4\.00 米）.*净功 -4\.00 焦耳.*当前动能 0\.00 焦耳.*停止后不模拟反向运动/);
  await expect(stage.getByTestId('work-energy-readouts')).toContainText('实际位移 s0.40 m');
  await expect(stage.getByTestId('work-energy-readouts')).toContainText('净功 Wₙₑₜ-4.00 J');
  await expect(stage.getByTestId('work-energy-readouts')).toContainText('当前动能 K0.00 J');

  const negativeBar = stage.locator('.energy-work-negative-bar');
  await expect(negativeBar).toBeVisible();
  const geometry = await stage.evaluate((element) => {
    const svg = element.querySelector('svg')!;
    const bar = svg.querySelector('.energy-work-negative-bar')!;
    const workValue = svg.querySelector('[data-testid="energy-work-value"]')!;
    const workCategory = svg.querySelector('[data-testid="energy-work-category"]')!;
    const track = svg.querySelector('.senior-physics-track')!;
    const barBox = (bar as SVGGraphicsElement).getBBox();
    const valueBox = (workValue as SVGGraphicsElement).getBBox();
    const categoryBox = (workCategory as SVGGraphicsElement).getBBox();
    const trackBox = (track as SVGGraphicsElement).getBBox();
    return {
      viewHeight: svg.viewBox.baseVal.height,
      fill: getComputedStyle(bar).fill,
      barBottom: barBox.y + barBox.height,
      valueBottom: valueBox.y + valueBox.height,
      categoryTop: categoryBox.y,
      categoryBottom: categoryBox.y + categoryBox.height,
      barLeft: barBox.x,
      trackRight: trackBox.x + trackBox.width,
    };
  });
  expect(geometry.fill).toBe('rgb(255, 144, 124)');
  expect(geometry.barBottom).toBeLessThan(geometry.viewHeight);
  expect(geometry.valueBottom).toBeLessThan(geometry.categoryTop);
  expect(geometry.categoryBottom).toBeLessThan(geometry.viewHeight);
  expect(geometry.barLeft).toBeGreaterThan(geometry.trackRight);

  await stage.evaluate((element) => { element.scrollLeft = element.scrollWidth - element.clientWidth; });
  const visibleGeometry = await stage.evaluate((element) => {
    const viewport = element.closest('.animation-viewport')!.getBoundingClientRect();
    const selectors = ['.energy-work-negative-bar', '[data-testid="energy-work-value"]', '[data-testid="energy-work-category"]'];
    return selectors.map((selector) => {
      const rect = element.querySelector(selector)!.getBoundingClientRect();
      return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom, viewportLeft: viewport.left, viewportRight: viewport.right, viewportTop: viewport.top, viewportBottom: viewport.bottom };
    });
  });
  for (const rect of visibleGeometry) {
    expect(rect.left).toBeGreaterThanOrEqual(rect.viewportLeft);
    expect(rect.right).toBeLessThanOrEqual(rect.viewportRight);
    expect(rect.top).toBeGreaterThanOrEqual(rect.viewportTop);
    expect(rect.bottom).toBeLessThanOrEqual(rect.viewportBottom);
  }
});

test('参数改变后读数一致，覆盖停止前、恰停、停止后及零初速负力', async ({ page }) => {
  await page.goto(topicUrl);
  const mass = page.getByRole('slider', { name: '质量 m' });
  const initialSpeed = page.getByRole('slider', { name: '初速度 vᵢ' });
  const force = page.getByRole('slider', { name: /恒合力/ });
  const displacement = page.getByRole('slider', { name: '总位移 s' });
  const progress = page.getByRole('slider', { name: '位移进度' });
  const stage = page.getByRole('region', { name: /功—能定理示意图/ });

  await mass.fill('4');
  await initialSpeed.fill('3');
  await force.fill('-10');
  await progress.fill('0.25');
  await expect(stage).toHaveAttribute('data-requested-displacement', '1.00');
  await expect(stage).toHaveAttribute('data-actual-displacement', '1.00');
  await expect(stage).toHaveAttribute('data-work-j', '-10.00');
  await expect(stage).toHaveAttribute('data-kinetic-energy-j', '8.00');
  await expect(stage).toHaveAttribute('data-speed-ms', '2.00');
  await expect(stage).toHaveAttribute('data-stopped', 'false');

  await progress.fill('0.45');
  await expect(stage).toHaveAttribute('data-actual-displacement', '1.80');
  await expect(stage).toHaveAttribute('data-work-j', '-18.00');
  await expect(stage).toHaveAttribute('data-kinetic-energy-j', '0.00');
  await expect(stage).toHaveAttribute('data-speed-ms', '0.00');
  await expect(stage).toHaveAttribute('data-stopped', 'true');
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', /请求位移 1\.80 米.*当前动能 0\.00 焦耳/);

  await displacement.fill('10');
  await progress.fill('0.75');
  await expect(stage).toHaveAttribute('data-requested-displacement', '7.50');
  await expect(stage).toHaveAttribute('data-actual-displacement', '1.80');
  await expect(stage).toHaveAttribute('data-work-j', '-18.00');

  await initialSpeed.fill('0');
  await expect(stage).toHaveAttribute('data-actual-displacement', '0.00');
  await expect(stage).toHaveAttribute('data-work-j', '0.00');
  await expect(stage).toHaveAttribute('data-kinetic-energy-j', '0.00');
  await expect(stage).toHaveAttribute('data-speed-ms', '0.00');
  await expect(stage).toHaveAttribute('data-stopped', 'true');
  await expect(stage.locator('[data-testid="work-energy-endpoint-label"]')).toHaveCount(0);
  await expect(progress).toHaveAttribute('aria-valuetext', '75%；请求位移 7.50 米；实际位移 0.00 米；已停止');

  await progress.fill('0');
  await expect(stage.locator('[data-testid="work-energy-endpoint-label"]')).toHaveCount(0);
  await expect(progress).toHaveAttribute('aria-valuetext', '0%；请求位移 0.00 米；实际位移 0.00 米；已停止');
});

test('最大正功边界的三根能量柱及数值标签彼此分离，并在横向视窗内完整可见', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const mass = page.getByRole('slider', { name: '质量 m' });
  const initialSpeed = page.getByRole('slider', { name: '初速度 vᵢ' });
  const force = page.getByRole('slider', { name: /恒合力/ });
  const displacement = page.getByRole('slider', { name: '总位移 s' });
  const progress = page.getByRole('slider', { name: '位移进度' });
  const stage = page.getByRole('region', { name: /功—能定理示意图/ });
  await mass.fill('5');
  await initialSpeed.fill('8');
  await force.fill('10');
  await displacement.fill('10');
  await progress.fill('1');
  await stage.evaluate((element) => { element.scrollLeft = element.scrollWidth - element.clientWidth; });

  const geometry = await stage.evaluate((element) => {
    const svg = element.querySelector('svg')!;
    const viewport = element.closest('.animation-viewport')!.getBoundingClientRect();
    const bars = ['.energy-potential-bar', '.energy-kinetic-bar', '.energy-total-bar'].map((selector) => {
      const box = (svg.querySelector(selector) as SVGGraphicsElement).getBBox();
      const rect = svg.querySelector(selector)!.getBoundingClientRect();
      return { x: box.x, y: box.y, width: box.width, height: box.height, left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
    });
    const values = ['energy-initial-value', 'energy-work-value', 'energy-final-value'].map((testId) => {
      const node = svg.querySelector(`[data-testid="${testId}"]`) as SVGGraphicsElement;
      const box = node.getBBox();
      const rect = node.getBoundingClientRect();
      return { x: box.x, y: box.y, width: box.width, height: box.height, left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
    });
    const categories = ['energy-initial-category', 'energy-work-category', 'energy-final-category'].map((testId) => {
      const node = svg.querySelector(`[data-testid="${testId}"]`) as SVGGraphicsElement;
      const box = node.getBBox();
      const rect = node.getBoundingClientRect();
      return { x: box.x, y: box.y, width: box.width, height: box.height, left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
    });
    return { viewHeight: svg.viewBox.baseVal.height, viewport: { left: viewport.left, right: viewport.right, top: viewport.top, bottom: viewport.bottom }, bars, values, categories };
  });

  for (const item of [...geometry.bars, ...geometry.values, ...geometry.categories]) {
    expect(item.x).toBeGreaterThanOrEqual(0);
    expect(item.y).toBeGreaterThanOrEqual(0);
    expect(item.y + item.height).toBeLessThan(geometry.viewHeight);
    expect(item.left).toBeGreaterThanOrEqual(geometry.viewport.left);
    expect(item.right).toBeLessThanOrEqual(geometry.viewport.right);
    expect(item.top).toBeGreaterThanOrEqual(geometry.viewport.top);
    expect(item.bottom).toBeLessThanOrEqual(geometry.viewport.bottom);
  }
  for (let left = 0; left < geometry.values.length; left += 1) {
    for (let right = left + 1; right < geometry.values.length; right += 1) {
      const a = geometry.values[left];
      const b = geometry.values[right];
      const separated = a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y;
      expect(separated).toBe(true);
    }
  }
});

test('零力不绘制方向箭头，控制器每次左右键只横移 80px 并能到达两端', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const force = page.getByRole('slider', { name: /恒合力/ });
  await force.fill('0');
  const stage = page.getByRole('region', { name: /功—能定理示意图/ });
  await expect(stage).toHaveAttribute('data-force-direction', 'none');
  await expect(stage.locator('line[stroke="#edc879"]')).toHaveCount(0);
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await stage.evaluate((element) => { element.scrollLeft = 0; });
  await stage.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(80);
  for (let i = 0; i < 5; i += 1) await page.keyboard.press('ArrowRight');
  const maxScroll = await stage.evaluate((element) => element.scrollWidth - element.clientWidth);
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(maxScroll);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(Math.max(0, maxScroll - 80));
  for (let i = 0; i < 5; i += 1) await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
});
