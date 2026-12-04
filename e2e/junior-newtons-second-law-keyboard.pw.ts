import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-newtons-second-law';
const title = '牛顿第二定律：合力、质量与加速度';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('320px 窄屏示意区可键盘横移，焦点顺序与力、质量滑块操作可达', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: '牛顿第二定律合力与加速度示意图' });
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const mass = page.getByRole('slider', { name: '质量 m' });
  const forceRight = page.getByRole('slider', { name: '向右水平外力 F_R' });
  const forceLeft = page.getByRole('slider', { name: '向左水平外力 F_L' });
  const readout = page.getByTestId('second-law-readout');

  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  await expect(stage).toHaveCSS('outline-style', 'solid');
  expect(await stage.locator('svg').getAttribute('tabindex')).toBeNull();
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  for (const control of [play, reset, speed, progress, mass, forceRight, forceLeft]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
    await expect(control).toHaveCSS('outline-style', 'solid');
  }

  await mass.focus();
  await mass.press('ArrowRight');
  await expect(mass).toHaveValue('2.5');
  await forceRight.press('ArrowRight');
  await expect(forceRight).toHaveValue('21');
  await forceLeft.press('ArrowRight');
  await expect(forceLeft).toHaveValue('11');
  await expect(readout).toContainText('+10 N');
  await expect(readout).toContainText('2.5 kg');
  await expect(readout).toContainText('4 m/s² · 向右');

  await progress.press('End');
  await expect(page.getByTestId('second-law-step')).toContainText('讲解步骤 4/4');
});

test('牛顿第二定律讲解可键盘播放、暂停、调整并重置默认状态', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const mass = page.getByRole('slider', { name: '质量 m' });
  const forceRight = page.getByRole('slider', { name: '向右水平外力 F_R' });
  const forceLeft = page.getByRole('slider', { name: '向左水平外力 F_L' });
  const readout = page.getByTestId('second-law-readout');

  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.press('ArrowDown');
  await mass.press('ArrowRight');
  await forceRight.press('ArrowRight');
  await forceLeft.press('ArrowRight');
  await progress.press('End');
  await expect(speed).toHaveValue('1.5');
  await expect(mass).toHaveValue('2.5');
  await expect(forceRight).toHaveValue('21');
  await expect(forceLeft).toHaveValue('11');
  await expect(readout).toContainText('+10 N');
  await expect(readout).toContainText('4 m/s² · 向右');
  await expect(page.getByTestId('second-law-step')).toContainText('讲解步骤 4/4');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(mass).toHaveValue('2');
  await expect(forceRight).toHaveValue('20');
  await expect(forceLeft).toHaveValue('10');
  await expect(readout).toContainText('+10 N');
  await expect(readout).toContainText('2 kg');
  await expect(readout).toContainText('+5 m/s² · 向右');
  await expect(page.getByTestId('second-law-step')).toContainText('讲解步骤 1/4');
});
