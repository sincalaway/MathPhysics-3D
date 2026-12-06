import { expect, test } from '@playwright/test';

const topicUrl = '/#/topic/senior-rough-incline-work';

test('粗糙斜面专题展示公式、默认读数和位移进度', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '粗糙斜面做功：重力与摩擦力的功—能变化' })).toBeVisible();
  const progress = page.getByRole('slider', { name: '位移进度' });
  await progress.fill('0.5');
  await expect(progress).toHaveAttribute('aria-valuetext', '50%；请求位移 3.00 米；实际位移 2.38 米；净功 -9.00 焦耳；动能 0.00 焦耳；已停止');
  const stage = page.getByTestId('rough-incline-work-stage');
  await expect(stage).toHaveAttribute('data-requested-displacement-m', '3.000');
  await expect(stage).toHaveAttribute('data-displacement-m', '2.381');
  await expect(stage).toHaveAttribute('data-stopped', 'true');
  await expect(stage).toHaveAttribute('data-stop-m', '2.381');
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', /摩擦力 .*方向向上坡.*摩擦做功 -.*净功 -.*进度是位移比例而非时间/);
});

test('参数范围和数值模型属性可操作，重置恢复默认值', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('rough-incline-work-stage');
  await page.getByRole('slider', { name: '斜面角度 θ' }).fill('0');
  await page.getByRole('slider', { name: '动摩擦因数 μₖ' }).fill('0');
  await page.getByRole('slider', { name: '位移进度' }).press('End');
  await expect(stage).toHaveAttribute('data-gravity-work-j', '0.000');
  await expect(stage).toHaveAttribute('data-friction-work-j', '0.000');
  await expect(stage).toHaveAttribute('data-stopped', 'false');
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByRole('slider', { name: '斜面角度 θ' })).toHaveValue('30');
  await expect(page.getByRole('slider', { name: '动摩擦因数 μₖ' })).toHaveValue('0.8');
  await expect(page.getByRole('slider', { name: '位移进度' })).toHaveValue('0');
});

test('窄屏可横向滚动，键盘控制、播放暂停和练习可达', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const stage = page.getByTestId('rough-incline-work-stage');
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await stage.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.getByRole('slider', { name: '位移进度' }).fill('0.25');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByRole('slider', { name: '位移进度' })).toHaveValue('0');
  await expect(page.getByRole('textbox', { name: '练习答案' }).first()).toBeVisible();
});

test('斜面角度、力方向与零力示意一致', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('rough-incline-work-stage');
  const angle = page.getByRole('slider', { name: '斜面角度 θ' });
  const friction = page.getByRole('slider', { name: '动摩擦因数 μₖ' });
  await expect(page.locator('.katex-error')).toHaveCount(0);
  for (const degrees of [0, 30, 80]) {
    await angle.fill(String(degrees));
    await friction.fill('0.8');
    const line = stage.locator('.rough-incline-surface');
    const values = await line.evaluate((element) => {
      const number = (key: string) => Number(element.getAttribute(key));
      return { dx: number('x2') - number('x1'), dy: number('y2') - number('y1') };
    });
    expect(Math.atan2(values.dy, values.dx) * 180 / Math.PI).toBeCloseTo(degrees, 7);
    const vector = async (id: string) => stage.getByTestId(id).evaluate((element) => {
      const n = (key: string) => Number(element.getAttribute(key));
      return { dx: n('x2') - n('x1'), dy: n('y2') - n('y1') };
    });
    const gravity = await vector('rough-incline-gravity-force');
    const normal = await vector('rough-incline-normal-force');
    const drag = await vector('rough-incline-friction-force');
    expect(gravity.dx).toBeCloseTo(0, 8);
    expect(gravity.dy).toBeGreaterThan(0);
    expect(normal.dx * values.dx + normal.dy * values.dy).toBeCloseTo(0, 7);
    expect(drag.dx * values.dx + drag.dy * values.dy).toBeLessThan(0);
    if (degrees === 0) await expect(stage.getByTestId('rough-incline-gravity-component')).toHaveCount(0);
    else {
      const component = await vector('rough-incline-gravity-component');
      expect(component.dx * values.dx + component.dy * values.dy).toBeGreaterThan(0);
    }
    await expect(stage.getByRole('img')).toHaveAttribute('aria-label', /完整重力 mg 19\.60 牛顿/);
  }
  await friction.fill('0');
  await expect(stage.getByTestId('rough-incline-friction-force')).toHaveCount(0);
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', /动摩擦力为零/);
  await expect(stage.locator('.rough-incline-subtitle')).toHaveText('动摩擦力为零，位移沿斜面向下');
});

test('不同斜率和端点下 SVG 文字不越界', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('rough-incline-work-stage');
  for (const degrees of [0, 30, 80]) {
    await page.getByRole('slider', { name: '斜面角度 θ' }).fill(String(degrees));
    for (const position of ['0', '1']) {
      await page.getByRole('slider', { name: '位移进度' }).fill(position);
      const overflow = await stage.locator('svg').evaluate((svg) => Array.from(svg.querySelectorAll('text')).map((node) => {
        const box = (node as SVGGraphicsElement).getBBox();
        return { text: node.textContent, x: box.x, y: box.y, right: box.x + box.width, bottom: box.y + box.height };
      }).filter((box) => box.x < -0.5 || box.y < -0.5 || box.right > 720.5 || box.bottom > 430.5));
      expect(overflow, `角度 ${degrees}°，进度 ${position}`).toEqual([]);
    }
  }
});
