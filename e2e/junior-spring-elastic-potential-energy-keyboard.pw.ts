import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-spring-elastic-potential-energy';
const title = '弹簧的弹性势能与形变量';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('弹性势能控件按实际 Tab 顺序可用方向键调参并同步读数与 SVG 名称', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const springConstant = page.getByRole('slider', { name: '劲度系数 k' });
  const displacement = page.getByRole('slider', { name: '目标形变量 x' });
  const readout = page.getByTestId('spring-elastic-energy-readout');

  await tabUntilFocused(page, play);
  await expect(play).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(reset).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(speed).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(speed).toHaveValue('1.5');
  await page.keyboard.press('Tab');
  await expect(progress).toBeFocused();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
  await expect(readout).toContainText('0.050 J');
  await expect(readout).toContainText('外力准静态功（从 x=0）+0.050 J');
  await expect(readout).toContainText('弹簧力做功 Wₛ（从 x=0）−0.050 J');

  await page.keyboard.press('Tab');
  await expect(springConstant).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(springConstant).toHaveValue('50');
  await page.keyboard.press('Tab');
  await expect(displacement).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  await expect(displacement).toHaveValue('0.03');

  await expect(readout).toContainText('0.023 J');
  await expect(readout).toContainText('+0.023 J');
  await expect(readout).toContainText('−0.023 J');
  await expect(page.getByRole('img', { name: /弹簧弹性势能示意：劲度系数 50 牛每米，当前形变量 \+0\.030 米，弹性势能 0\.023 焦，准静态外力功 0\.023 焦，弹簧力做功 负0\.023 焦；目标形变量 \+0\.030 米，目标势能 0\.023 焦/ })).toBeVisible();
});

test('动画进度端点、播放暂停和重置支持键盘操作并恢复默认参数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const springConstant = page.getByRole('slider', { name: '劲度系数 k' });
  const displacement = page.getByRole('slider', { name: '目标形变量 x' });
  const readout = page.getByTestId('spring-elastic-energy-readout');

  await progress.focus();
  await page.keyboard.press('Home');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(readout).toContainText('0.000 J');
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
  await expect(readout).toContainText('0.050 J');
  await expect(page.getByRole('img', { name: /当前形变量 \+0\.050 米，弹性势能 0\.050 焦/ })).toBeVisible();

  await springConstant.focus();
  await page.keyboard.press('ArrowRight');
  await displacement.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(springConstant).toHaveValue('50');
  await expect(displacement).toHaveValue('0.04');
  await expect(readout).toContainText('0.040 J');

  await play.focus();
  await page.keyboard.press('Enter');
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(springConstant).toHaveValue('40');
  await expect(displacement).toHaveValue('0.05');
  await expect(readout).toContainText('0.000 J');
  await expect(page.getByRole('img', { name: /劲度系数 40 牛每米，当前形变量 0\.000 米，弹性势能 0\.000 焦，准静态外力功 0\.000 焦，弹簧力做功 0\.000 焦/ })).toBeVisible();
});
