import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-thermal-equilibrium-mixing';
const title = '同种液体混合后的热平衡温度';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('热平衡控件按实际 Tab 顺序可键盘调参并同步读数与 SVG 名称', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const hotMass = page.getByRole('slider', { name: '热水质量 m_h' });
  const coldMass = page.getByRole('slider', { name: '冷水质量 m_c' });
  const hotTemperature = page.getByRole('slider', { name: '热水初温 T_h' });
  const coldTemperature = page.getByRole('slider', { name: '冷水初温 T_c' });
  const readout = page.getByTestId('thermal-equilibrium-readout');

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
  await page.keyboard.press('Tab');
  await expect(hotMass).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(hotMass).toHaveValue('0.3');
  await page.keyboard.press('Tab');
  await expect(coldMass).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(coldMass).toHaveValue('0.3');
  await page.keyboard.press('Tab');
  await expect(hotTemperature).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(hotTemperature).toHaveValue('90');
  await page.keyboard.press('Tab');
  await expect(coldTemperature).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(coldTemperature).toHaveValue('30');

  await expect(readout).toContainText('60°C');
  await expect(readout).toContainText('37,656 J');
  await expect(page.getByRole('img', { name: /热水 0\.30 千克、90°C.*冷水 0\.30 千克、30°C.*共同温度为 60°C.*热水放出 37,656 焦耳.*冷水吸收 37,656 焦耳/ })).toBeVisible();
});

test('热平衡进度、播放暂停和重置支持键盘操作并恢复默认参数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const hotMass = page.getByRole('slider', { name: '热水质量 m_h' });
  const coldMass = page.getByRole('slider', { name: '冷水质量 m_c' });
  const hotTemperature = page.getByRole('slider', { name: '热水初温 T_h' });
  const coldTemperature = page.getByRole('slider', { name: '冷水初温 T_c' });
  const readout = page.getByTestId('thermal-equilibrium-readout');

  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
  await expect(page.getByTestId('thermal-equilibrium-step')).toContainText('第 3 步 / 3');
  await expect(page.getByTestId('thermal-equilibrium-equation')).toContainText('=40°C');

  await hotMass.focus();
  await page.keyboard.press('ArrowRight');
  await coldMass.focus();
  await page.keyboard.press('ArrowLeft');
  await hotTemperature.focus();
  await page.keyboard.press('ArrowRight');
  await coldTemperature.focus();
  await page.keyboard.press('ArrowRight');
  await expect(readout).toContainText('0.30 kg · 90°C');
  await expect(readout).toContainText('0.30 kg · 30°C');
  await expect(readout).toContainText('60°C');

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
  await expect(hotMass).toHaveValue('0.2');
  await expect(coldMass).toHaveValue('0.4');
  await expect(hotTemperature).toHaveValue('80');
  await expect(coldTemperature).toHaveValue('20');
  await expect(readout).toContainText('40°C');
  await expect(readout).toContainText('33,472 J');
  await expect(page.getByTestId('thermal-equilibrium-step')).toContainText('第 1 步 / 3');
  await expect(page.getByRole('img', { name: /热水 0\.20 千克、80°C.*冷水 0\.40 千克、20°C.*共同温度为 40°C.*热水放出 33,472 焦耳.*冷水吸收 33,472 焦耳/ })).toBeVisible();
});
