import { expect, test, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-free-fall';
const title = '竖直自由落体：下落距离与速度';

async function expectNoPageOverflow(page: Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('320px 窄屏控件可按 Tab 聚焦，时间端点与讲解进度联动更新自由落体读数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expectNoPageOverflow(page, 320);

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const targetTime = page.getByRole('slider', { name: '目标下落时间 t' });
  const readout = page.getByTestId('free-fall-readout');
  const visual = page.getByTestId('free-fall-svg');
  const object = page.getByTestId('free-fall-object');

  await play.focus();
  await expect(play).toBeFocused();
  for (const control of [reset, speed, progress, targetTime]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }

  await targetTime.press('ArrowRight');
  await expect(targetTime).toHaveValue('2.1');
  await expect(readout).toContainText('2.1 s');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('目标时间 2.1 秒'));

  await targetTime.press('End');
  await expect(targetTime).toHaveValue('4');
  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
  await expect(readout).toContainText('78.4 m');
  await expect(readout).toContainText('39.2 m/s');
  await expect(page.getByTestId('free-fall-step')).toContainText('讲解步骤 4/4');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('当前下落距离 78.4 米，向下速度 39.2 米每秒'));
  const velocityArrow = page.getByTestId('free-fall-velocity-arrow');
  await expect(velocityArrow).toHaveCount(1);
  expect(Number(await velocityArrow.getAttribute('y2'))).toBeGreaterThan(Number(await velocityArrow.getAttribute('y1')));
  await expect(object).toHaveAttribute('cy', '202');

  await targetTime.press('Home');
  await expect(targetTime).toHaveValue('0');
  await expect(readout).toContainText('0 s');
  await expect(readout).toContainText('0 m');
  await expect(readout).toContainText('0 m/s');
  await expect(page.getByTestId('free-fall-velocity-arrow')).toHaveCount(0);
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('当前下落距离 0 米，向下速度 0 米每秒'));
  await expectNoPageOverflow(page, 320);
});

test('自由落体讲解可用键盘播放暂停、调整速度和进度，并重置到默认时间', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const targetTime = page.getByRole('slider', { name: '目标下落时间 t' });
  const readout = page.getByTestId('free-fall-readout');

  await play.focus();
  await page.keyboard.press('Enter');
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.focus();
  await speed.press('ArrowDown');
  await expect(speed).toHaveValue('1.5');
  await targetTime.focus();
  await targetTime.press('End');
  await expect(readout).toContainText('4 s');
  await progress.focus();
  await progress.press('End');
  await expect(readout).toContainText('78.4 m');
  await expect(readout).toContainText('39.2 m/s');
  await expect(page.getByTestId('free-fall-step')).toContainText('讲解步骤 4/4');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(reset).toBeFocused();
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(targetTime).toHaveValue('2');
  await expect(readout).toContainText('2 s');
  await expect(readout).toContainText('0 m');
  await expect(readout).toContainText('0 m/s');
  await expect(page.getByTestId('free-fall-step')).toContainText('讲解步骤 1/4');
});
