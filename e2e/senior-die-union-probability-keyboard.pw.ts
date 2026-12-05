import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-die-union-probability';
const readout = (page: Page) => page.locator('.fair-die-union-readout');

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('公平六面骰事件并集动画区域不可达');
}

test('320px 窄屏无页面横溢出，动画区可双向键盘横移且控制项 Tab 顺序明确', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '两事件的并与概率加法', level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: /公平六面骰事件并集动画/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  await expect(stage).toHaveCSS('outline-style', 'solid');
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);

  const controls = [
    page.getByRole('button', { name: '播放动画' }),
    page.getByRole('button', { name: '重置动画和参数' }),
    page.getByRole('combobox', { name: '速度' }),
    page.getByRole('slider', { name: '动画进度' }),
    page.getByRole('button', { name: '0：A={2,4,6}，B={3}（互斥但非互补）', exact: true }),
  ];
  for (const control of controls) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }
});

test('预设选项可用 Enter 与 Space 键切换，事件集合和概率读数同步更新', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.locator('.fair-die-union-stage');
  const complementary = page.getByRole('button', { name: '1：A={2,4,6}，B={1,3,5}（互补且互斥）', exact: true });
  const overlapping = page.getByRole('button', { name: '2：A={2,4,6}，B={4,5,6}（交集={4,6}）', exact: true });
  const empty = page.getByRole('button', { name: '3：A=∅，B={1}（互斥）', exact: true });

  await complementary.focus();
  await page.keyboard.press('Enter');
  await expect(complementary).toHaveAttribute('aria-pressed', 'true');
  await expect(stage).toHaveAttribute('data-preset', '1');
  await expect(readout(page)).toContainText('并集 A∪B（6 个）{1, 2, 3, 4, 5, 6}');
  await expect(readout(page)).toContainText('P(A∪B) = 6/6 = 1/1');

  await overlapping.focus();
  await page.keyboard.press('Space');
  await expect(overlapping).toHaveAttribute('aria-pressed', 'true');
  await expect(stage).toHaveAttribute('data-preset', '2');
  await expect(readout(page)).toContainText('交集 A∩B（2 个）{4, 6}');
  await expect(readout(page)).toContainText('P(A∪B) = 4/6 = 2/3');

  await empty.focus();
  await page.keyboard.press('Enter');
  await expect(stage).toHaveAttribute('data-preset', '3');
  await expect(readout(page)).toContainText('事件 A（0 个）{}');
  await expect(readout(page)).toContainText('并集 A∪B（1 个）{1}');
});

test('360px 窄屏进度 Home、End、ArrowLeft 对应当前骰面并保持概率读数', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 820 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(360);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const visual = page.getByRole('img', { name: /事件并集与加法法则/ });

  await progress.focus();
  await progress.press('Home');
  await expect(progress).toHaveValue('0');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('当前进度正在核查结果 1'));
  await expect(visual.locator('g[data-outcome="1"] rect')).toHaveAttribute('stroke', '#ffffff');

  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('当前进度正在核查结果 6'));
  await expect(visual.locator('g[data-outcome="6"] rect')).toHaveAttribute('stroke', '#ffffff');

  await progress.press('ArrowLeft');
  await expect(progress).toHaveValue('0.99');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('当前进度正在核查结果 6'));
  await expect(visual.locator('g[data-outcome="6"] rect')).toHaveAttribute('stroke', '#ffffff');
  await expect(readout(page)).toContainText('P(A∪B) = 4/6 = 2/3');
});

test('Enter 与 Space 播放暂停，键盘选择速度并重置回默认预设与进度', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const preset = page.getByRole('button', { name: '2：A={2,4,6}，B={4,5,6}（交集={4,6}）', exact: true });
  const stage = page.locator('.fair-die-union-stage');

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
  await preset.focus();
  await page.keyboard.press('Space');
  await expect(stage).toHaveAttribute('data-preset', '2');
  await progress.focus();
  await progress.press('End');
  await expect(progress).toHaveValue('1');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(reset).toBeFocused();
  await expect(stage).toHaveAttribute('data-preset', '0');
  await expect(progress).toHaveValue('0');
  await expect(speed).toHaveValue('1');
  await expect(readout(page)).toContainText('并集 A∪B（4 个）{2, 3, 4, 6}');
  await expect(stage).toHaveAttribute('aria-label', expect.stringContaining('当前进度正在核查结果 1'));
});
