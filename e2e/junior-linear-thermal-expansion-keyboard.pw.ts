import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-linear-thermal-expansion';
const title = '固体的线膨胀与温度变化';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('线膨胀控件按实际 Tab 顺序可用方向键调参并同步读数与 SVG 名称', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const iron = page.getByRole('button', { name: '铁（代表值）· 12' });
  const copper = page.getByRole('button', { name: '铜（代表值）· 17' });
  const aluminium = page.getByRole('button', { name: '铝（代表值）· 25' });
  const initialLength = page.getByRole('slider', { name: '初始长度 L₀' });
  const temperature = page.getByRole('slider', { name: '温度变化 ΔT' });
  const readout = page.getByTestId('linear-expansion-readout');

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

  await page.keyboard.press('Tab');
  await expect(iron).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(copper).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(aluminium).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(initialLength).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(initialLength).toHaveValue('2.5');
  await page.keyboard.press('Tab');
  await expect(temperature).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(temperature).toHaveValue('35');

  await expect(readout).toContainText('铝 · 25 × 10⁻⁶/°C');
  await expect(readout).toContainText('+2.188 mm');
  await expect(readout).toContainText('2.502188 m');
  await expect(page.getByRole('img', { name: /铝代表线膨胀系数 25 乘以 10 的负 6 次方每摄氏度，初始长度 2\.500 米，温度变化 \+35°C；完整变化为 \+2\.188 毫米，末长 2\.502188 米。当前演示到 100%，状态：伸长/ })).toBeVisible();
});

test('线膨胀进度、播放暂停和重置支持键盘操作并恢复默认参数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const initialLength = page.getByRole('slider', { name: '初始长度 L₀' });
  const temperature = page.getByRole('slider', { name: '温度变化 ΔT' });
  const readout = page.getByTestId('linear-expansion-readout');

  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(readout).toContainText('+2.000 mm');
  await expect(page.getByRole('img', { name: /当前演示到 100%，状态：伸长/ })).toBeVisible();

  await initialLength.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(initialLength).toHaveValue('1.5');
  await temperature.focus();
  await page.keyboard.press('ArrowRight');
  await expect(temperature).toHaveValue('45');
  await expect(readout).toContainText('+1.688 mm');
  await expect(readout).toContainText('1.501688 m');

  await progress.press('Home');
  await expect(progress).toHaveValue('0');
  await expect(readout).toContainText('0.000 mm');
  await expect(page.getByRole('img', { name: /当前演示到 0%，状态：长度不变/ })).toBeVisible();

  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(initialLength).toHaveValue('2');
  await expect(temperature).toHaveValue('40');
  await expect(readout).toContainText('0.000 mm');
  await expect(readout).toContainText('2.000000 m');
  await expect(page.getByRole('img', { name: /初始长度 2\.000 米，温度变化 \+40°C；完整变化为 \+2\.000 毫米，末长 2\.002000 米。当前演示到 0%，状态：长度不变/ })).toBeVisible();
});
