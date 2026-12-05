import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-complementary-events-die';
const title = '互补事件与补事件概率';
const readout = (page: Page) => page.locator('.complement-probability-readout');

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('公平六面骰补事件动画区域不可达');
}

async function expectPartition(page: Page, eventCount: number, complementCount: number): Promise<void> {
  const faces = page.locator('.classical-probability-face');
  await expect(faces).toHaveCount(6);
  await expect(page.locator('.classical-probability-face[data-event="true"]')).toHaveCount(eventCount);
  await expect(page.locator('.classical-probability-face[data-complement="true"]')).toHaveCount(complementCount);
  expect(await page.locator('svg.senior-svg g[data-event="true"][data-complement="true"]').count()).toBe(0);
  expect(await page.locator('svg.senior-svg g[data-outcome]').count()).toBe(6);
  expect(await page.locator('svg.senior-svg g[data-outcome]').evaluateAll((groups) =>
    groups.every((group) => (group.getAttribute('data-event') === 'true') !== (group.getAttribute('data-complement') === 'true')),
  )).toBe(true);
}

test('320px 窄屏无页面横溢出，动画区可双向键盘横移且控件 Tab 顺序准确', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: /公平六面骰互补事件动画/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  await expect(stage).toHaveCSS('outline-style', 'solid');
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const threshold = page.getByRole('slider', { name: '事件阈值 k（点数 ≥ k）' });
  for (const control of [play, reset, speed, progress, threshold]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }
});

test('阈值 Home、ArrowRight、End 真实键盘操作同步集合、概率与六结果互斥划分', async ({ page }) => {
  await page.goto(topicUrl);
  const threshold = page.getByRole('slider', { name: '事件阈值 k（点数 ≥ k）' });
  const visual = page.locator('svg.senior-svg');

  await threshold.focus();
  await threshold.press('Home');
  await expect(threshold).toHaveValue('1');
  await expect(readout(page)).toContainText('事件 A（点数 ≥ 1）{1, 2, 3, 4, 5, 6}');
  await expect(readout(page)).toContainText('补事件 Aᶜ（点数 < 1）{}');
  await expect(readout(page)).toContainText('事件概率 P(A)6/6 = 1/1');
  await expect(readout(page)).toContainText('补事件概率 P(Aᶜ)0/6 = 0/1');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('A 与 A 的补事件互斥且合起来覆盖全部六个结果'));
  await expectPartition(page, 6, 0);

  await threshold.press('ArrowRight');
  await expect(threshold).toHaveValue('2');
  await expect(readout(page)).toContainText('事件 A（点数 ≥ 2）{2, 3, 4, 5, 6}');
  await expect(readout(page)).toContainText('补事件 Aᶜ（点数 < 2）{1}');
  await expect(readout(page)).toContainText('事件概率 P(A)5/6 = 5/6');
  await expect(readout(page)).toContainText('补事件概率 P(Aᶜ)1/6 = 1/6');
  await expectPartition(page, 5, 1);

  await threshold.press('End');
  await expect(threshold).toHaveValue('6');
  await expect(readout(page)).toContainText('事件 A（点数 ≥ 6）{6}');
  await expect(readout(page)).toContainText('补事件 Aᶜ（点数 < 6）{1, 2, 3, 4, 5}');
  await expect(readout(page)).toContainText('事件概率 P(A)1/6 = 1/6');
  await expect(readout(page)).toContainText('补事件概率 P(Aᶜ)5/6 = 5/6');
  await expectPartition(page, 1, 5);
});

test('360px 进度 Home、End、ArrowLeft 对应当前核查结果并保持六结果划分', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 820 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(360);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const visual = page.locator('svg.senior-svg');

  await progress.focus();
  await progress.press('Home');
  await expect(progress).toHaveValue('0');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('当前进度正在核查结果 1'));
  await expect(visual.locator('g[data-outcome="1"] rect')).toHaveAttribute('stroke', '#f0c66f');

  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('当前进度正在核查结果 6'));
  await expect(visual.locator('g[data-outcome="6"] rect')).toHaveAttribute('stroke', '#f0c66f');

  await progress.press('ArrowLeft');
  await expect(progress).toHaveValue('0.99');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('当前进度正在核查结果 6'));
  await expect(visual.locator('g[data-outcome="6"] rect')).toHaveAttribute('stroke', '#f0c66f');
  await expectPartition(page, 2, 4);
});

test('真实 Enter/Space 播放暂停、速度修改及参数进度修改后键盘重置恢复默认', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const threshold = page.getByRole('slider', { name: '事件阈值 k（点数 ≥ k）' });

  await play.focus();
  await page.keyboard.press('Enter');
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.focus();
  await page.keyboard.press('ArrowDown');
  await expect(speed).toHaveValue('1.5');
  await threshold.focus();
  await threshold.press('End');
  await progress.focus();
  await progress.press('End');
  await expect(threshold).toHaveValue('6');
  await expect(progress).toHaveValue('1');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(reset).toBeFocused();
  await expect(threshold).toHaveValue('5');
  await expect(progress).toHaveValue('0');
  await expect(speed).toHaveValue('1');
  await expect(readout(page)).toContainText('事件 A（点数 ≥ 5）{5, 6}');
  await expect(readout(page)).toContainText('补事件 Aᶜ（点数 < 5）{1, 2, 3, 4}');
  await expect(page.locator('svg.senior-svg')).toHaveAttribute('aria-label', expect.stringContaining('当前进度正在核查结果 1'));
});
