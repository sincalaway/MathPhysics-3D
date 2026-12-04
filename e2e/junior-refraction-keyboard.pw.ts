import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-refraction';
const title = '光的折射：入射角与折射角';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('折射控件按 Tab 顺序可键盘调整并联动计算读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.locator('.speed-control select');
  const progress = page.getByRole('slider', { name: '动画进度' });
  const n1 = page.getByRole('slider', { name: '入射介质折射率 n₁' });
  const n2 = page.getByRole('slider', { name: '折射介质折射率 n₂' });
  const incidentAngle = page.getByRole('slider', { name: /入射角 θ₁/ });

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
  await expect(page.getByTestId('refraction-step')).toContainText('第 3 步 / 3');

  await page.keyboard.press('Tab');
  await expect(n1).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(n1).toHaveValue('1.001');
  await page.keyboard.press('Tab');
  await expect(n2).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(n2).toHaveValue('1.334');
  await page.keyboard.press('Tab');
  await expect(incidentAngle).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(incidentAngle).toHaveValue('44');

  await expect(page.getByTestId('refraction-readout')).toContainText('≈44.00°');
  await expect(page.getByTestId('refraction-readout')).toContainText('≈31.42°');
  await expect(page.getByTestId('refraction-readout')).toContainText('0.5213 ≤ 1');
  await expect(page.getByRole('img', { name: /上方介质折射率 1\.001，下方介质折射率 1\.334；入射角相对法线 44\.00 度，折射角相对法线 31\.42 度/ })).toBeVisible();
});

test('键盘可触达全反射边界，且讲解播放暂停与重置恢复默认折射读数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const n1 = page.getByRole('slider', { name: '入射介质折射率 n₁' });
  const n2 = page.getByRole('slider', { name: '折射介质折射率 n₂' });
  const incidentAngle = page.getByRole('slider', { name: /入射角 θ₁/ });
  const readout = page.getByTestId('refraction-readout');

  await n1.focus();
  await page.keyboard.press('End');
  await expect(n1).toHaveValue('1.7');
  await n2.focus();
  await page.keyboard.press('Home');
  await expect(n2).toHaveValue('1');
  await incidentAngle.focus();
  await page.keyboard.press('End');
  await expect(incidentAngle).toHaveValue('89');
  await expect(page.getByTestId('refraction-condition')).toContainText('发生全反射；本批不模拟反射光，不伪造折射角');
  await expect(readout).toContainText('sinθ₂ > 1');
  await expect(readout).toContainText('折射角（相对法线）—');
  await expect(page.getByRole('img', { name: /发生全反射，本批不模拟反射光/ })).toBeVisible();

  await incidentAngle.focus();
  await page.keyboard.press('Home');
  await expect(incidentAngle).toHaveValue('0');
  await expect(readout).toContainText('0°');
  await expect(page.getByTestId('refraction-condition')).toContainText('可折射');

  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('refraction-step')).toContainText('第 3 步 / 3');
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
  await expect(n1).toHaveValue('1');
  await expect(n2).toHaveValue('1.333');
  await expect(incidentAngle).toHaveValue('45');
  await expect(readout).toContainText('≈32.04°');
  await expect(page.getByTestId('refraction-condition')).toContainText('可折射');
});
