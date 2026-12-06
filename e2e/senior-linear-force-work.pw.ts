import { expect, test } from '@playwright/test';

const topicUrl = '/#/topic/senior-linear-force-work';

test('展示线性变力公式、图像和默认梯形面积', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '线性变力做功：F–s 图像下的梯形面积' })).toBeVisible();
  const progress = page.getByRole('slider', { name: '位移进度' });
  await progress.press('End');
  await expect(progress).toHaveAttribute('aria-valuetext', '100%；位移 4.00 米；已扫面积功 16.00 焦耳');
  await expect(page.getByRole('img', { name: /已扫面积净功 16\.00 焦耳.*当前动能 17\.00 焦耳/ })).toBeVisible();
});

test('中点面积几何与 F0/F1 边界读数保持正确', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '位移进度' });
  const stage = page.getByTestId('linear-force-stage');
  const area = stage.getByTestId('linear-force-swept-area');
  await expect(area).toHaveAttribute('d', 'M 70 260 L 70 196 L 70 196 L 70 260 Z');
  await expect(stage).toHaveAttribute('data-work-j', '0.00');
  await progress.fill('0.5');
  await expect(stage).toHaveAttribute('data-displacement-m', '2.00');
  await expect(stage).toHaveAttribute('data-work-j', '6.00');
  const middle = await stage.locator('svg').evaluate((svg) => {
    const area = svg.querySelector('[data-testid="linear-force-swept-area"]')!;
    const curve = svg.querySelector('[data-testid="linear-force-curve"]')!;
    const areaPath = area.getAttribute('d')!;
    const curvePath = curve.getAttribute('d')!;
    const numbers = areaPath.match(/-?\d+(?:\.\d+)?/g)!.map(Number);
    return { areaPath, curvePath, numbers, viewBox: svg.getAttribute('viewBox') };
  });
  expect(middle.viewBox).toBe('0 0 600 350');
  expect(middle.areaPath).toBe('M 70 260 L 70 196 L 250 132 L 250 260 Z');
  expect(middle.curvePath).toBe('M 70 196 L 430 68');
  expect(middle.numbers).toEqual([70, 260, 70, 196, 250, 132, 250, 260]);

  await page.getByRole('slider', { name: '起点净力 F₀' }).fill('0');
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-work-j', '12.00');
  await expect(area).toHaveAttribute('d', 'M 70 260 L 70 260 L 430 68 L 430 260 Z');
  await page.getByRole('slider', { name: '终点净力 F₁' }).fill('0');
  await expect(stage).toHaveAttribute('data-work-j', '0.00');
  await expect(stage).toHaveAttribute('data-kinetic-energy-j', '1.00');
  await page.getByRole('slider', { name: '起点净力 F₀' }).fill('10');
  await progress.fill('0.5');
  await expect(stage).toHaveAttribute('data-work-j', '15.00');
  await expect(stage).toHaveAttribute('data-kinetic-energy-j', '16.00');
  await expect(area).toHaveAttribute('d', 'M 70 260 L 70 68 L 250 164 L 250 260 Z');
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-work-j', '20.00');
  await expect(area).toHaveAttribute('d', 'M 70 260 L 70 68 L 430 260 L 430 260 Z');
  await page.getByRole('slider', { name: '起点净力 F₀' }).fill('2');
  await page.getByRole('slider', { name: '终点净力 F₁' }).fill('2');
  await expect(stage).toHaveAttribute('data-work-j', '8.00');
  await expect(area).toHaveAttribute('d', 'M 70 260 L 70 68 L 430 68 L 430 260 Z');
});

test('零与最大参数下 SVG 文本均不出界或互相碰撞，面积路径到达几何边界', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('linear-force-stage');
  const inputs = [
    ['质量 m', '5'], ['初速度 vᵢ（必须为正）', '8'], ['起点净力 F₀', '10'],
    ['终点净力 F₁', '10'], ['总路程 L', '10'],
  ] as const;
  for (const [name, value] of inputs) await page.getByRole('slider', { name }).fill(value);
  const progress = page.getByRole('slider', { name: '位移进度' });
  await progress.press('End');
  const geometry = await stage.locator('svg').evaluate((svg) => {
    const viewBox = svg.viewBox.baseVal;
    const texts = [...svg.querySelectorAll('text')].map((element) => {
      const box = (element as SVGGraphicsElement).getBBox();
      return { text: element.textContent, x: box.x, y: box.y, right: box.x + box.width, bottom: box.y + box.height };
    });
    const area = svg.querySelector('[data-testid="linear-force-swept-area"]')!.getAttribute('d')!;
    return { viewBox: { width: viewBox.width, height: viewBox.height }, texts, area };
  });
  for (const text of geometry.texts) {
    expect(text.x, `${text.text} left`).toBeGreaterThanOrEqual(0);
    expect(text.y, `${text.text} top`).toBeGreaterThanOrEqual(0);
    expect(text.right, `${text.text} right`).toBeLessThanOrEqual(geometry.viewBox.width);
    expect(text.bottom, `${text.text} bottom`).toBeLessThanOrEqual(geometry.viewBox.height);
  }
  for (let i = 0; i < geometry.texts.length; i += 1) {
    for (let j = i + 1; j < geometry.texts.length; j += 1) {
      const a = geometry.texts[i];
      const b = geometry.texts[j];
      const overlap = a.x < b.right && b.x < a.right && a.y < b.bottom && b.y < a.bottom;
      expect(overlap, `文本重叠: ${a.text} / ${b.text}`).toBe(false);
    }
  }
  expect(geometry.area).toBe('M 70 260 L 70 68 L 430 68 L 430 260 Z');

  await page.getByRole('slider', { name: '起点净力 F₀' }).fill('0');
  await page.getByRole('slider', { name: '终点净力 F₁' }).fill('0');
  await expect(stage).toHaveAttribute('data-work-j', '0.00');
});

test('390px 下完整图可横向滚动，左右方向键移动一次', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const stage = page.getByTestId('linear-force-stage');
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await stage.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
});

test('播放暂停、重置与线性变力练习可用', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '位移进度' });
  await progress.fill('0.5');
  const play = page.getByRole('button', { name: '播放动画' });
  await play.click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await page.getByRole('textbox', { name: '练习答案' }).first().fill('15');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了').first()).toBeVisible();
});
