import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-newtons-first-law';
const title = '牛顿第一定律：合外力为零与惯性';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('320px 窄屏图形可键盘横移，控件依次可达且左右力和初速度键盘调节联动状态', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: '牛顿第一定律受力与速度示意图，可横向滚动查看；聚焦后使用左右方向键' });
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const left = page.getByRole('slider', { name: '向左的水平力 F_L' });
  const right = page.getByRole('slider', { name: '向右的水平力 F_R' });
  const velocity = page.getByRole('slider', { name: '初速度 v₀' });
  const readout = page.getByTestId('first-law-readout');

  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  await expect(stage).toHaveCSS('outline-style', 'solid');
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  for (const control of [play, reset, speed, progress, left, right, velocity]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }
  await velocity.press('ArrowRight');
  await expect(velocity).toHaveValue('2.5');
  await expect(readout).toContainText('v₀=+2.5 m/s；保持向右匀速直线运动');
  await left.press('ArrowRight');
  await expect(left).toHaveValue('21');
  await expect(readout).toContainText('-1 N · 不为零');
  await expect(readout).toContainText('后续速度不由本模型计算');
  await right.press('ArrowRight');
  await expect(right).toHaveValue('21');
  await expect(readout).toContainText('0 N · 为零');
  await expect(readout).toContainText('v₀=+2.5 m/s；保持向右匀速直线运动');
  await progress.press('End');
  await expect(page.getByTestId('first-law-step')).toContainText('讲解步骤 4/4');
});

test('牛顿第一定律讲解可键盘播放、暂停与重置并恢复默认状态', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const left = page.getByRole('slider', { name: '向左的水平力 F_L' });
  const right = page.getByRole('slider', { name: '向右的水平力 F_R' });
  const velocity = page.getByRole('slider', { name: '初速度 v₀' });
  const readout = page.getByTestId('first-law-readout');

  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.press('ArrowDown');
  await left.press('ArrowRight');
  await right.press('ArrowLeft');
  await velocity.press('ArrowLeft');
  await progress.press('End');
  await expect(readout).toContainText('-2 N · 不为零');
  await expect(page.getByTestId('first-law-step')).toContainText('条件不成立');
  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(left).toHaveValue('20');
  await expect(right).toHaveValue('20');
  await expect(velocity).toHaveValue('2');
  await expect(readout).toContainText('0 N · 为零');
  await expect(readout).toContainText('v₀=+2 m/s；保持向右匀速直线运动');
  await expect(page.getByTestId('first-law-step')).toContainText('讲解步骤 1/4');
});
