import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-independent-events-coin-tosses';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 141; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('独立事件硬币投掷动画区域不可由键盘到达');
}

test('320、360、375、414px 窄视口无页面级横向溢出且概率读数完整可见', async ({ page }) => {
  await page.goto(topicUrl);
  const readout = page.locator('.independent-coin-readout');
  for (const width of [320, 360, 375, 414]) {
    await page.setViewportSize({ width, height: 850 });
    await expect.poll(() => page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
    const bounds = await readout.boundingBox();
    expect(bounds, `概率读数应在 ${width}px 视口中可见`).not.toBeNull();
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width + 1);
  }
});

test('320px 与 360px 下动画舞台可由 Tab 聚焦并用方向键横向查看', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByRole('region', { name: /两次公平硬币投掷的独立事件动画/ });
  for (const width of [320, 360]) {
    await page.setViewportSize({ width, height: 850 });
    await tabUntilFocused(page, stage);
    await expect(stage).toBeFocused();
    await expect(stage).toHaveCSS('outline-style', 'solid');
    const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
    expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    await page.keyboard.press('ArrowLeft');
    await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
  }
});

test('进度滑块可用方向键逐项浏览，Home 与 End 到达四结果两端', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const stage = page.getByTestId('independent-coin-stage');
  await progress.focus();
  for (let index = 0; index < 34; index += 1) await progress.press('ArrowRight');
  await expect(stage).toHaveAttribute('data-current-outcome', 'HT');
  await expect(progress).toHaveValue('0.34');
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-current-outcome', 'TT');
  await expect(progress).toHaveValue('1');
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-current-outcome', 'HH');
  await expect(progress).toHaveValue('0');
});

test('播放、暂停和重置按钮可由 Enter 与 Space 操作', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeVisible();
  await pause.focus();
  await page.keyboard.press('Space');
  await expect(play).toBeVisible();
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.focus();
  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('independent-coin-stage')).toHaveAttribute('data-current-outcome', 'TT');
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.getByTestId('independent-coin-stage')).toHaveAttribute('data-current-outcome', 'HH');
});
