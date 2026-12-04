import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-kinetic-friction';
const title = '水平面上滑动物体的动摩擦力';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('动摩擦参数可由键盘调节，方向反转与零摩擦状态同步到读数和示意图', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const mass = page.getByRole('slider', { name: '滑动物体质量 m' });
  const coefficient = page.getByRole('slider', { name: '动摩擦因数 μₖ' });
  const directionGroup = page.getByRole('group', { name: '物体相对水平面的滑动方向' });
  const left = directionGroup.getByRole('button', { name: '向左', exact: true });
  const right = directionGroup.getByRole('button', { name: '向右', exact: true });
  const readout = page.getByTestId('kinetic-friction-readout');
  const visual = page.locator('svg.kinetic-friction-visual');

  await tabUntilFocused(page, mass);
  await expect(mass).toBeFocused();
  for (const control of [coefficient, left, right]) {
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
  await expect(readout).toContainText('49 N');
  await expect(readout).toContainText('58.8 N');
  await expect(readout).toContainText('向左');
  await expect(readout).toContainText('向右');
  await expect(page.getByTestId('kinetic-friction-force-arrow')).toHaveAttribute('x2', '285');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('质量 5.0 千克，相对水平面向左滑动'));
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('动摩擦力大小 58.8 牛，方向向右'));

  await coefficient.focus();
  await page.keyboard.press('Home');
  await expect(coefficient).toHaveValue('0');
  await expect(readout).toContainText('0 N');
  await expect(readout).toContainText('为零');
  await expect(page.getByTestId('kinetic-friction-force-arrow')).toHaveCount(0);
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('动摩擦力大小 0 牛，方向为零'));

  await coefficient.focus();
  await page.keyboard.press('End');
  await right.focus();
  await page.keyboard.press('Enter');
  await expect(right).toHaveAttribute('aria-pressed', 'true');
  await expect(readout).toContainText('58.8 N');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('动摩擦力大小 58.8 牛，方向向左'));
  await expect(page.getByTestId('kinetic-friction-force-arrow')).toHaveAttribute('x2', '145');
});

test('动摩擦讲解可用键盘播放暂停、到达末步并重置默认参数', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const mass = page.getByRole('slider', { name: '滑动物体质量 m' });
  const coefficient = page.getByRole('slider', { name: '动摩擦因数 μₖ' });
  const directionGroup = page.getByRole('group', { name: '物体相对水平面的滑动方向' });
  const left = directionGroup.getByRole('button', { name: '向左', exact: true });
  const right = directionGroup.getByRole('button', { name: '向右', exact: true });
  const readout = page.getByTestId('kinetic-friction-readout');

  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('kinetic-friction-step')).toContainText('讲解步骤 5/5');
  await play.focus();
  await page.keyboard.press('Enter');
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.focus();
  await page.keyboard.press('ArrowDown');
  await mass.focus();
  await page.keyboard.press('Home');
  await coefficient.focus();
  await page.keyboard.press('Home');
  await left.focus();
  await page.keyboard.press('Enter');
  await expect(speed).toHaveValue('1.5');
  await expect(mass).toHaveValue('0.5');
  await expect(coefficient).toHaveValue('0');
  await expect(left).toHaveAttribute('aria-pressed', 'true');
  await expect(readout).toContainText('4.9 N');
  await expect(readout).toContainText('0 N');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(speed).toHaveValue('1');
  await expect(mass).toHaveValue('2');
  await expect(coefficient).toHaveValue('0.3');
  await expect(right).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('kinetic-friction-step')).toContainText('讲解步骤 1/5');
  await expect(readout).toContainText('19.6 N');
  await expect(readout).toContainText('5.88 N');
  await expect(page.getByTestId('kinetic-friction-force-arrow')).toHaveAttribute('x2', '145');
});
