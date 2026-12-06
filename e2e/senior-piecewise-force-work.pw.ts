import { expect, test } from '@playwright/test';

const topicUrl = '/#/topic/senior-piecewise-force-work';

test('显示分段线性力图、有符号面积、公式和首次停止边界', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '一维分段变力做功：F–s 有符号面积与动能变化' })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  const progress = page.getByRole('slider', { name: '位移进度' });
  const stage = page.getByTestId('piecewise-force-stage');
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-requested-displacement-m', '6.000');
  await expect(stage).toHaveAttribute('data-displacement-m', '4.125');
  await expect(stage).toHaveAttribute('data-work-j', '-9.000');
  await expect(stage).toHaveAttribute('data-kinetic-energy-j', '0.000');
  await expect(stage).toHaveAttribute('data-stopped', 'true');
  await expect(page.getByRole('slider', { name: '位移进度' })).toHaveAttribute('aria-valuetext', /请求位移 6\.00 米；实际位移 4\.13 米；累计净功 -9\.00 焦耳；动能 0\.00 焦耳；已停止/);
  await expect(page.getByRole('img', { name: /图像轴下方代表负功/ })).toBeVisible();
  await expect(stage.getByTestId('piecewise-force-area-positive')).toHaveCount(1);
  await expect(stage.getByTestId('piecewise-force-area-negative')).toHaveCount(3);
});

test('位置扫描逐段累计代数面积，且请求点尚未到停止点时保持可达', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '位移进度' });
  const stage = page.getByTestId('piecewise-force-stage');
  await progress.fill('0.5');
  await expect(stage).toHaveAttribute('data-displacement-m', '3.000');
  await expect(stage).toHaveAttribute('data-work-j', '-1.500');
  await expect(stage).toHaveAttribute('data-kinetic-energy-j', '7.500');
  await expect(stage).toHaveAttribute('data-stopped', 'false');
  await expect(page.getByRole('slider', { name: '位移进度' })).toHaveAttribute('aria-valuetext', /预计首停 4\.13 米/);
});

test('全零力净功为零并保留初速度，图中不显示负功面积', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('piecewise-force-stage');
  for (const name of ['F₀ 起点净力', 'F₁ 节点净力', 'F₂ 节点净力', 'F₃ 终点净力']) {
    await page.getByRole('slider', { name }).fill('0');
  }
  await page.getByRole('slider', { name: '位移进度' }).press('End');
  await expect(stage).toHaveAttribute('data-work-j', '0.000');
  await expect(stage).toHaveAttribute('data-kinetic-energy-j', '9.000');
  await expect(stage).toHaveAttribute('data-speed-ms', '3.000');
  await expect(stage).toHaveAttribute('data-stopped', 'false');
  await expect(stage.getByTestId('piecewise-force-area-negative')).toHaveCount(0);
});

test('窄屏下 SVG 文本不出界、可横向滚动并由方向键移动', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const stage = page.getByTestId('piecewise-force-stage');
  const geometry = await stage.locator('svg').evaluate((svg) => {
    const viewBox = svg.viewBox.baseVal;
    const texts = [...svg.querySelectorAll('text')].map((element) => {
      const box = (element as SVGGraphicsElement).getBBox();
      return { text: element.textContent, x: box.x, y: box.y, right: box.x + box.width, bottom: box.y + box.height };
    });
    return { width: viewBox.width, height: viewBox.height, texts };
  });
  for (const item of geometry.texts) {
    expect(item.x, `${item.text} left`).toBeGreaterThanOrEqual(0);
    expect(item.y, `${item.text} top`).toBeGreaterThanOrEqual(0);
    expect(item.right, `${item.text} right`).toBeLessThanOrEqual(geometry.width);
    expect(item.bottom, `${item.text} bottom`).toBeLessThanOrEqual(geometry.height);
  }
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await stage.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
});

test('播放、暂停、重置与分段力练习可用', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '位移进度' });
  await progress.fill('0.4');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await page.getByRole('textbox', { name: '练习答案' }).first().fill('9');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了').first()).toBeVisible();
});
