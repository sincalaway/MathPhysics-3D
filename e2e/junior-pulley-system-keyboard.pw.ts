import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-pulley-system';
const title = '理想滑轮组：承重绳段数、机械优势与距离关系';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('320px 窄屏滑轮组示意区可键盘横移，控件顺序及绳段参数读数可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: '滑轮组图形，可用左右方向键横向查看' });
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const weight = page.getByRole('slider', { name: '负载重力 G' });
  const height = page.getByRole('slider', { name: '负载上升高度 h' });
  const strandGroup = page.getByRole('group', { name: '承重绳段数 N' });
  const strandChoices = ['2', '3', '4', '5', '6'].map((label) => strandGroup.getByRole('button', { name: label, exact: true }));
  const readout = page.getByTestId('pulley-system-readout');

  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  await expect(stage).toHaveCSS('outline-style', 'solid');
  await expect(stage.locator('svg')).not.toHaveAttribute('tabindex');
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  for (const control of [play, reset, speed, progress, weight, height, ...strandChoices]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }

  await weight.focus();
  await page.keyboard.press('End');
  await expect(weight).toHaveValue('160');
  await height.focus();
  await page.keyboard.press('End');
  await expect(height).toHaveValue('1');
  const fiveStrands = strandChoices[3];
  await fiveStrands.focus();
  await page.keyboard.press('Enter');
  await expect(fiveStrands).toHaveAttribute('aria-pressed', 'true');
  await expect(readout).toContainText('5 段');
  await expect(readout).toContainText('32 N');
  await expect(readout).toContainText('5 m（向上）');
  await expect(readout).toContainText('160 J');
  await expect(readout).toContainText('100%');
  await expect(page.getByTestId('pulley-system-strand-5')).toBeVisible();
  await expect(page.locator('svg.pulley-system-visual')).toHaveAttribute('aria-label', expect.stringContaining('5 段直接支撑负载的承重绳段'));
  await expect(page.locator('svg.pulley-system-visual')).toHaveAttribute('aria-label', expect.stringContaining('自由端向上移动 5 米'));
});

test('滑轮组讲解可键盘播放暂停、选择偶数绳段并恢复默认参数', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const weight = page.getByRole('slider', { name: '负载重力 G' });
  const height = page.getByRole('slider', { name: '负载上升高度 h' });
  const strandGroup = page.getByRole('group', { name: '承重绳段数 N' });
  const twoStrands = strandGroup.getByRole('button', { name: '2', exact: true });
  const fourStrands = strandGroup.getByRole('button', { name: '4', exact: true });
  const readout = page.getByTestId('pulley-system-readout');

  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('pulley-system-step')).toContainText('讲解步骤 5/5');
  await play.focus();
  await page.keyboard.press('Enter');
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.focus();
  await page.keyboard.press('ArrowDown');
  await weight.focus();
  await page.keyboard.press('Home');
  await height.focus();
  await page.keyboard.press('Home');
  await twoStrands.focus();
  await page.keyboard.press('Enter');
  await expect(speed).toHaveValue('1.5');
  await expect(weight).toHaveValue('40');
  await expect(height).toHaveValue('0.2');
  await expect(twoStrands).toHaveAttribute('aria-pressed', 'true');
  await expect(readout).toContainText('20 N');
  await expect(readout).toContainText('0.4 m（向下）');
  await expect(readout).toContainText('8 J');
  await expect(readout).toContainText('2 段');
  await expect(readout).toContainText('100%');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(speed).toHaveValue('1');
  await expect(weight).toHaveValue('120');
  await expect(height).toHaveValue('0.5');
  await expect(fourStrands).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('pulley-system-step')).toContainText('讲解步骤 1/5');
  await expect(readout).toContainText('30 N');
  await expect(readout).toContainText('2 m（向下）');
  await expect(readout).toContainText('60 J');
  await expect(readout).toContainText('4 段');
  await expect(readout).toContainText('100%');
});
