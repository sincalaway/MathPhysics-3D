import { expect, test } from '@playwright/test';

test.describe('senior right cone volume', () => {
  test('入口、draft、公式、参数变化、p³ 进度和键盘可操作', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: /直圆锥体积：同底同高圆柱的三分之一/ }).first()).toBeVisible();
    await page.locator('a.topic-card').filter({ hasText: '直圆锥体积：同底同高圆柱的三分之一' }).click();
    await expect(page).toHaveURL(/senior-right-cone-volume/);
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByText('OpenStax Prealgebra 2e')).toBeVisible();
    await expect(page.getByTestId('right-cone-total-volume')).toContainText('56.55');
    const radius = page.getByLabel('底面半径 r（演示范围）');
    await radius.focus();
    await page.keyboard.press('End');
    await expect(radius).toHaveValue('6');
    await expect(page.getByTestId('right-cone-total-volume')).toContainText('226.19');
    await radius.fill('3');
    await expect(page.getByTestId('right-cone-total-volume')).toContainText('56.55');
    const progress = page.getByLabel('动画进度');
    await progress.focus();
    await page.keyboard.press('Home');
    await expect(page.getByTestId('right-cone-current-volume')).toContainText('0.00');
    await page.keyboard.press('End');
    await expect(page.getByTestId('right-cone-current-volume')).toContainText('56.55');
    await expect(page.getByTestId('right-cone-current-volume')).toContainText('p³');
    await expect(progress).toHaveValue('1');
    const stage = page.getByRole('region', { name: '直圆锥体积：三分之一与相似比互动动画' });
    await stage.focus();
    await expect(stage).toBeFocused();
  });

  test('390px 无横向溢出', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/#/topic/senior-right-cone-volume');
    await expect(page.getByRole('region', { name: '直圆锥体积：三分之一与相似比互动动画' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });

  test('半程体积是八分之一，参数极值和刷新深链', async ({ page }) => {
    await page.goto('/#/topic/senior-right-cone-volume');
    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.fill('0.5');
    await expect(page.getByTestId('right-cone-current-volume')).toContainText('7.07 cm³');
    await expect(page.getByRole('img', { name: /高度比例 p=50%，相似小圆锥半径 1\.50 厘米，高 3\.00 厘米/ })).toBeVisible();
    const radius = page.getByRole('slider', { name: '底面半径 r（演示范围）' });
    const height = page.getByRole('slider', { name: '圆锥高 h（演示范围）' });
    await radius.focus(); await page.keyboard.press('Home');
    await height.focus(); await page.keyboard.press('End');
    await expect(radius).toHaveValue('1'); await expect(height).toHaveValue('10');
    await expect(page.getByTestId('right-cone-total-volume')).toContainText('10.47');
    await expect(page.getByTestId('right-cone-current-volume')).toContainText('1.31');
    await page.reload();
    await expect(page.getByRole('heading', { name: '直圆锥体积：同底同高圆柱的三分之一', level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  });

  test('两道练习可提交正确答案', async ({ page }) => {
    await page.goto('/#/topic/senior-right-cone-volume');
    const questions = page.locator('.practice-question');
    await expect(questions).toHaveCount(2);
    await expect(questions.nth(0).getByRole('textbox', { name: '练习答案' })).toHaveAttribute('inputmode', 'text');
    await questions.nth(0).getByRole('textbox', { name: '练习答案' }).fill('12π cm³');
    await questions.nth(0).getByRole('button', { name: '检查答案' }).click();
    await expect(questions.nth(0).locator('.practice-feedback')).toContainText('答对了');
    await questions.nth(1).getByRole('textbox', { name: '练习答案' }).fill('1/8');
    await questions.nth(1).getByRole('button', { name: '检查答案' }).click();
    await expect(questions.nth(1).locator('.practice-feedback')).toContainText('答对了');
  });
});
