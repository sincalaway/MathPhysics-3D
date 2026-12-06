import { expect, test } from '@playwright/test';
const url = '/#/topic/senior-uniform-electric-potential';
test('位置滑块、参数键盘与播放键盘操作', async ({ page }) => {
  await page.goto(url);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const distance = page.getByRole('slider', { name: '板间距 d' });
  const field = page.getByRole('slider', { name: '竖直电场分量 Eᵧ' });
  await progress.press('End'); await expect(progress).toHaveValue('1');
  await distance.press('ArrowRight'); await expect(distance).toHaveValue('0.085');
  await field.press('ArrowLeft'); await expect(field).toHaveValue('400');
  const play = page.getByRole('button', { name: '播放动画' });
  await play.press('Enter'); await expect(page.getByRole('button', { name: '暂停动画' })).toBeFocused();
  await page.keyboard.press('Space'); await expect(page.getByRole('button', { name: '播放动画' })).toBeFocused();
});
