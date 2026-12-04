import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-static-friction';
const title = '水平面上静止物体的静摩擦力';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('静摩擦参数可由键盘调节，方向与临界及超限读数同步', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const mass = page.getByRole('slider', { name: '静止物体质量 m' });
  const coefficient = page.getByRole('slider', { name: '静摩擦因数 μₛ' });
  const appliedForce = page.getByRole('slider', { name: '水平外力大小 F∥' });
  const directionGroup = page.getByRole('group', { name: '水平外力方向' });
  const left = directionGroup.getByRole('button', { name: '向左', exact: true });
  const right = directionGroup.getByRole('button', { name: '向右', exact: true });
  const readout = page.getByTestId('static-friction-readout');
  const status = page.getByTestId('static-friction-status');
  const visual = page.locator('svg.static-friction-visual');
  const appliedArrow = page.getByTestId('static-friction-applied-arrow');
  const responseArrow = page.getByTestId('static-friction-response-arrow');

  await tabUntilFocused(page, mass);
  await expect(mass).toBeFocused();
  for (const control of [coefficient, appliedForce, left, right]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }

  await mass.focus();
  await page.keyboard.press('End');
  await expect(mass).toHaveValue('5');
  await coefficient.focus();
  await page.keyboard.press('End');
  await expect(coefficient).toHaveValue('1.2');
  await left.focus();
  await page.keyboard.press('Enter');
  await expect(left).toHaveAttribute('aria-pressed', 'true');
  await expect(right).toHaveAttribute('aria-pressed', 'false');
  await expect(appliedArrow).toHaveAttribute('x1', '270');
  await expect(appliedArrow).toHaveAttribute('x2', '160');

  await appliedForce.focus();
  await page.keyboard.press('End');
  await expect(appliedForce).toHaveValue('60');
  await expect(readout).toContainText('49 N');
  await expect(readout).toContainText('58.8 N');
  await expect(readout).toContainText('60 N，向左');
  await expect(status).toContainText('不能保持静止');
  await expect(responseArrow).toHaveCount(0);
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('实际静摩擦力 不适用'));

  for (let index = 0; index < 12; index += 1) await page.keyboard.press('ArrowDown');
  await expect(appliedForce).toHaveValue('58.8');
  await expect(status).toContainText('临界状态');
  await expect(responseArrow).toHaveAttribute('x1', '160');
  await expect(responseArrow).toHaveAttribute('x2', '270');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('实际静摩擦力 58.8 牛，方向向右'));

  await page.keyboard.press('ArrowDown');
  await expect(appliedForce).toHaveValue('58.7');
  await expect(status).toContainText('静摩擦与水平外力平衡');
  await expect(readout).toContainText('58.7 N，向右');
});

test('静摩擦讲解可用键盘播放暂停、调整速度并重置默认参数', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const progress = page.getByRole('slider', { name: '动画进度' });
  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const mass = page.getByRole('slider', { name: '静止物体质量 m' });
  const coefficient = page.getByRole('slider', { name: '静摩擦因数 μₛ' });
  const appliedForce = page.getByRole('slider', { name: '水平外力大小 F∥' });
  const directionGroup = page.getByRole('group', { name: '水平外力方向' });
  const left = directionGroup.getByRole('button', { name: '向左', exact: true });
  const right = directionGroup.getByRole('button', { name: '向右', exact: true });
  const readout = page.getByTestId('static-friction-readout');

  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('static-friction-step')).toContainText('讲解步骤 4/4');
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
  await mass.focus();
  await page.keyboard.press('Home');
  await coefficient.focus();
  await page.keyboard.press('Home');
  await appliedForce.focus();
  await page.keyboard.press('End');
  await left.focus();
  await page.keyboard.press('Enter');
  await expect(mass).toHaveValue('0.5');
  await expect(coefficient).toHaveValue('0');
  await expect(appliedForce).toHaveValue('60');
  await expect(left).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('static-friction-status')).toContainText('不能保持静止');
  await expect(readout).toContainText('4.9 N');
  await expect(readout).toContainText('0 N');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(speed).toHaveValue('1');
  await expect(mass).toHaveValue('2');
  await expect(coefficient).toHaveValue('0.5');
  await expect(appliedForce).toHaveValue('4');
  await expect(right).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('static-friction-step')).toContainText('讲解步骤 1/4');
  await expect(readout).toContainText('19.6 N');
  await expect(readout).toContainText('9.8 N');
  await expect(readout).toContainText('4 N，向左');
});
