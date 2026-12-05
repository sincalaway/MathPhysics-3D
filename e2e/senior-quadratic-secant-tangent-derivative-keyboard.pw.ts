import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-quadratic-secant-tangent-derivative';
const readout = (page: Page) => page.locator('.quadratic-sec-tan-readout');

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 160; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('二次函数割线—切线动画目标不可达');
}

async function pressArrow(page: Page, key: 'ArrowLeft' | 'ArrowRight', count: number): Promise<void> {
  for (let index = 0; index < count; index += 1) await page.keyboard.press(key);
}

test('实际 Tab 顺序覆盖播放、速度、进度、a、h，并可用键盘联动参数', async ({ page }) => {
  await page.goto(topicUrl);

  const stage = page.getByRole('region', { name: /二次函数割线趋近切线动画/ });
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const aSlider = page.getByRole('slider', { name: '切点横坐标 a' });
  const hSlider = page.getByRole('slider', { name: '割线步长 h（含 0 的极限目标）' });

  await tabUntilFocused(page, stage);
  for (const control of [play, reset, speed, progress, aSlider, hSlider]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }

  await expect(hSlider).toHaveValue('1');
  await page.keyboard.press('Home');
  await expect(hSlider).toHaveValue('-2');
  await expect(readout(page)).toContainText('当前 h=-2');
  await expect(page.locator('[data-testid="secant-line"]')).toHaveCount(1);

  await speed.focus();
  await page.keyboard.press('ArrowUp');
  await expect(speed).toHaveValue('0.5');
  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('svg.quadratic-sec-tan-svg')).toHaveAttribute('aria-label', /当前 h→0.*差商定义要求 h≠0/);
});

test('h 从负侧经 0 到正侧的键盘输入同步斜率、SVG 说明、点位与割线', async ({ page }) => {
  await page.goto(topicUrl);
  const hSlider = page.getByRole('slider', { name: '割线步长 h（含 0 的极限目标）' });
  const svg = page.locator('svg.quadratic-sec-tan-svg');
  const secant = page.locator('[data-testid="secant-line"]');
  const circles = page.locator('.quadratic-sec-tan-svg circle');

  await hSlider.focus();
  await page.keyboard.press('Home');
  await pressArrow(page, 'ArrowRight', 19); // -2 + 1.9 = -0.1
  await expect(hSlider).toHaveValue('-0.1');
  await expect(readout(page)).toContainText('Q=(0.9, 0.81)');
  await expect(readout(page)).toContainText('m_sec=2a+h=1.9');
  await expect(svg).toHaveAttribute('aria-label', /Q=\(0.9, 0.81\).*割线斜率 2a\+h=1.9/);
  const negativeSecantPath = await secant.getAttribute('d');
  const negativeQ = await circles.nth(1).evaluate((element) => ({ cx: element.getAttribute('cx'), cy: element.getAttribute('cy') }));

  await page.keyboard.press('ArrowRight');
  await expect(hSlider).toHaveValue('0');
  await expect(readout(page)).toContainText('h→0（极限目标；差商定义要求 h≠0）');
  await expect(secant).toHaveCount(0);
  await expect(circles).toHaveCount(1);
  await expect(svg).toHaveAttribute('aria-label', /当前 h→0.*切线斜率 2a=2/);

  await page.keyboard.press('ArrowRight');
  await expect(hSlider).toHaveValue('0.1');
  await expect(readout(page)).toContainText('Q=(1.1, 1.21)');
  await expect(readout(page)).toContainText('m_sec=2a+h=2.1');
  await expect(svg).toHaveAttribute('aria-label', /Q=\(1.1, 1.21\).*割线斜率 2a\+h=2.1/);
  const positiveSecantPath = await secant.getAttribute('d');
  const positiveQ = await circles.nth(1).evaluate((element) => ({ cx: element.getAttribute('cx'), cy: element.getAttribute('cy') }));

  expect(negativeSecantPath).not.toBe(positiveSecantPath);
  expect(negativeQ).not.toEqual(positiveQ);
});

test('360px 窄屏保持可访问图形说明，键盘控制播放暂停、进度和重置可恢复联动状态', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 820 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(360);

  const stage = page.getByRole('region', { name: /二次函数割线趋近切线动画/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  const play = page.getByRole('button', { name: '播放动画' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const aSlider = page.getByRole('slider', { name: '切点横坐标 a' });
  const hSlider = page.getByRole('slider', { name: '割线步长 h（含 0 的极限目标）' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });

  await aSlider.focus();
  await page.keyboard.press('End');
  await hSlider.focus();
  await page.keyboard.press('Home');
  await pressArrow(page, 'ArrowRight', 19);
  await expect(page.locator('svg.quadratic-sec-tan-svg')).toHaveAttribute('aria-label', /P=\(4, 16\).*Q=\(3.9, 15.21\)/);

  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('svg.quadratic-sec-tan-svg')).toHaveAttribute('aria-label', /P=\(4, 16\).*当前 h→0/);

  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(aSlider).toHaveValue('1');
  await expect(hSlider).toHaveValue('1');
  await expect(page.locator('svg.quadratic-sec-tan-svg')).toHaveAttribute('aria-label', /P=\(1, 1\).*Q=\(2, 4\).*割线斜率 2a\+h=3/);
});
