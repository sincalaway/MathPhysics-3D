import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-atmospheric-pressure';
const title = '大气压与托里拆利水银气压计';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('大气压参数与液体选择按实际 Tab 顺序支持键盘操作并同步液柱读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const pressure = page.getByRole('slider', { name: '大气压强 p_atm' });
  const water = page.getByRole('button', { name: '水（等效比较）' });
  const mercury = page.getByRole('button', { name: '水银' });
  const readout = page.getByTestId('atmospheric-pressure-readout');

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
  await expect(page.getByTestId('atmospheric-pressure-lesson-step')).toContainText('第 4 步');

  await page.keyboard.press('Tab');
  await expect(pressure).toBeFocused();
  await page.keyboard.press('End');
  await expect(pressure).toHaveValue('110');
  await expect(readout).toContainText('110.000 kPa');
  await expect(readout).toContainText('824.49 mm');
  await expect(readout).toContainText('11.21 m');

  await page.keyboard.press('Tab');
  await expect(mercury).toBeFocused();
  await expect(mercury).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Tab');
  await expect(water).toBeFocused();
  await page.keyboard.press('Space');
  await expect(water).toHaveAttribute('aria-pressed', 'true');
  await expect(mercury).toHaveAttribute('aria-pressed', 'false');
  await expect(readout).toContainText('当前选择：水（等效比较）柱高11.21305 m');

  await page.keyboard.press('Shift+Tab');
  await expect(mercury).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(mercury).toHaveAttribute('aria-pressed', 'true');
  await expect(water).toHaveAttribute('aria-pressed', 'false');
  await expect(readout).toContainText('当前选择：水银柱高0.82449 m');
  await expect(page.getByTestId('atmospheric-pressure-barometer-svg')).toHaveAttribute('aria-label', expect.stringContaining('大气绝对压强 110.000 千帕；管顶近似真空；当前水银柱高 0.82449 米；标准参数下水银柱 824.49 毫米、等效水柱 11.21 米'));
});

test('键盘可控制大气压范围、讲解端点、液体切换及播放暂停和默认值重置', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const pressure = page.getByRole('slider', { name: '大气压强 p_atm' });
  const water = page.getByRole('button', { name: '水（等效比较）' });
  const mercury = page.getByRole('button', { name: '水银' });
  const readout = page.getByTestId('atmospheric-pressure-readout');

  await progress.focus();
  await page.keyboard.press('Home');
  await expect(progress).toHaveValue('0');
  await expect(page.getByTestId('atmospheric-pressure-lesson-step')).toContainText('第 1 步');
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('atmospheric-pressure-lesson-step')).toContainText('第 4 步');

  await pressure.focus();
  await page.keyboard.press('Home');
  await expect(pressure).toHaveValue('80');
  await expect(readout).toContainText('80.000 kPa');
  await expect(page.getByTestId('atmospheric-pressure-barometer-svg')).toHaveAttribute('aria-label', expect.stringContaining('大气绝对压强 80.000 千帕'));

  await water.focus();
  await page.keyboard.press('Enter');
  await expect(water).toHaveAttribute('aria-pressed', 'true');
  await expect(readout).toContainText('当前选择：水（等效比较）柱高8.15494 m');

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
  await expect(progress).toHaveValue('0');
  await expect(pressure).toHaveValue('101.325');
  await expect(speed).toHaveValue('1');
  await expect(water).toHaveAttribute('aria-pressed', 'false');
  await expect(mercury).toHaveAttribute('aria-pressed', 'true');
  await expect(readout).toContainText('101.325 kPa');
  await expect(readout).toContainText('759.47 mm');
  await expect(readout).toContainText('10.33 m');
  await expect(page.getByTestId('atmospheric-pressure-lesson-step')).toContainText('第 1 步');
});
