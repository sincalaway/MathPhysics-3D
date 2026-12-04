import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-newtons-third-law';
const title = '牛顿第三定律：相互作用中的一对力';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('320px 窄屏图形可键盘横移，力值滑块端点与等大反向力对同步', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: '牛顿第三定律两物体受力图，可横向滚动查看；聚焦后使用左右方向键' });
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const force = page.getByRole('slider', { name: '相互作用力大小 F' });
  const readout = page.getByTestId('third-law-readout');
  const visual = page.locator('svg.newtons-third-law-svg');
  const forceOnA = page.getByTestId('third-law-force-on-a');
  const forceOnB = page.getByTestId('third-law-force-on-b');

  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  await expect(stage).toHaveCSS('outline-style', 'solid');
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  for (const control of [play, reset, speed, progress, force]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }
  await force.press('ArrowRight');
  await expect(force).toHaveValue('21');
  await expect(readout).toContainText('-21 N');
  await expect(readout).toContainText('+21 N');
  await expect(readout).toContainText('各自作用于不同物体');
  await expect(readout).toContainText('分别画，不相消');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('A 对 B 的力为 +21 牛，作用在 B 上；B 对 A 的力为 -21 牛，作用在 A 上'));
  expect(Number(await forceOnA.getAttribute('x2'))).toBeLessThan(302);
  expect(Number(await forceOnB.getAttribute('x2'))).toBeGreaterThan(338);

  await force.press('End');
  await expect(force).toHaveValue('50');
  await expect(readout).toContainText('-50 N');
  await expect(readout).toContainText('+50 N');
  await expect(forceOnA).toHaveAttribute('x2', '222');
  await expect(forceOnB).toHaveAttribute('x2', '418');

  await force.press('Home');
  await expect(force).toHaveValue('0');
  await expect(readout).toContainText('0 N');
  await expect(readout).toContainText('+0 N');
  await expect(forceOnA).toHaveCount(0);
  await expect(forceOnB).toHaveCount(0);
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('两力大小均为 0 牛，方向相反'));
  await progress.press('End');
  await expect(page.getByTestId('third-law-step')).toContainText('讲解步骤 4/4');
});

test('牛顿第三定律讲解可键盘播放暂停、调整速度并重置默认参数', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const force = page.getByRole('slider', { name: '相互作用力大小 F' });
  const readout = page.getByTestId('third-law-readout');

  await play.focus();
  await page.keyboard.press('Enter');
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.press('ArrowDown');
  await force.press('ArrowLeft');
  await progress.press('End');
  await expect(speed).toHaveValue('1.5');
  await expect(force).toHaveValue('19');
  await expect(readout).toContainText('-19 N');
  await expect(readout).toContainText('+19 N');
  await expect(page.getByTestId('third-law-step')).toContainText('讲解步骤 4/4');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(force).toHaveValue('20');
  await expect(readout).toContainText('-20 N');
  await expect(readout).toContainText('+20 N');
  await expect(page.getByTestId('third-law-step')).toContainText('讲解步骤 1/4');
});
