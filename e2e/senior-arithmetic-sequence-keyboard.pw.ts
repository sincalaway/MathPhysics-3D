import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-arithmetic-sequence';
const title = '等差数列通项与前 n 项和';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('等差数列目标在 Tab 顺序中不可达');
}

test('320/390px 无页面级溢出，等差数列 region 可用左右键横向滚动', async ({ page }) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto(topicUrl);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);

    const stage = page.getByRole('region', { name: /等差数列柱状图/ });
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

test('控件按真实 Tab 顺序可达，参数 Home/End、进度端点和奇数项中柱配对同步更新', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);

  const stage = page.getByRole('region', { name: /等差数列柱状图/ });
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const firstTerm = page.getByRole('slider', { name: '首项 a₁' });
  const difference = page.getByRole('slider', { name: '公差 d' });
  const termCount = page.getByRole('slider', { name: '项数 n' });

  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  for (const control of [play, reset, speed, progress, firstTerm, difference, termCount]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }

  await firstTerm.press('Home');
  await expect(firstTerm).toHaveValue('1');
  await difference.press('End');
  await expect(difference).toHaveValue('4');
  await termCount.press('Home');
  await expect(termCount).toHaveValue('4');
  await termCount.press('End');
  await expect(termCount).toHaveValue('10');

  await progress.press('Home');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');

  await termCount.press('Home');
  await page.keyboard.press('ArrowRight');
  await expect(termCount).toHaveValue('5');
  await expect(page.getByRole('img', { name: /5 项等差数列，首项 1，公差 4，第 5 项为 17，前 5 项和为 45/ })).toBeVisible();
  await expect(page.locator('.senior-sequence-bar--middle')).toHaveCount(1);
  await expect(page.locator('.senior-sequence-bar--pair-a')).toHaveCount(2);
  await expect(page.locator('.senior-sequence-bar--pair-b')).toHaveCount(2);
  await expect(page.locator('.senior-sequence-readout')).toContainText('S₅ = 5 × (1 + 17) ÷ 2 = 45');
});

test('播放暂停、速度和重置支持键盘操作并恢复等差数列默认状态', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const firstTerm = page.getByRole('slider', { name: '首项 a₁' });
  const difference = page.getByRole('slider', { name: '公差 d' });
  const termCount = page.getByRole('slider', { name: '项数 n' });

  await firstTerm.press('End');
  await difference.press('End');
  await termCount.press('End');
  await progress.press('End');
  await speed.focus();
  await page.keyboard.press('ArrowDown');
  await expect(speed).toHaveValue('1.5');

  await play.focus();
  await page.keyboard.press('Enter');
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(reset).toBeFocused();
  await expect(progress).toHaveValue('0');
  await expect(firstTerm).toHaveValue('3');
  await expect(difference).toHaveValue('2');
  await expect(termCount).toHaveValue('6');
  await expect(speed).toHaveValue('1');
  await expect(page.getByRole('img', { name: /6 项等差数列，首项 3，公差 2，第 1 项为 3，前 6 项和为 48/ })).toBeVisible();
});
