import { expect, test } from '@playwright/test';

test.describe('senior right cylinder volume', () => {
  test('入口、draft、数据、参数变化、进度和键盘可操作', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: /直圆柱体积：底面积与高/ }).first()).toBeVisible();
    await page.locator('a.topic-card').filter({ hasText: '直圆柱体积：底面积与高' }).click();
    await expect(page).toHaveURL(/senior-right-cylinder-volume/);
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByText('OpenStax Contemporary Mathematics')).toBeVisible();
    await expect(page.getByTestId('right-cylinder-total-volume')).toContainText('75.40');
    const radius = page.getByLabel('底面半径 r（演示范围）');
    await radius.focus();
    await page.keyboard.press('End');
    await expect(radius).toHaveValue('5');
    await radius.fill('3');
    await expect(page.getByTestId('right-cylinder-base-area')).toContainText('28.27');
    const progress = page.getByLabel('动画进度');
    await progress.focus();
    await page.keyboard.press('End');
    await expect(page.getByTestId('right-cylinder-current-volume')).toContainText('169.65');
    await expect(progress).toHaveValue('1');
    const stage = page.getByRole('region', { name: '直圆柱体积：底面积与高互动动画' });
    await stage.focus();
    await expect(stage).toBeFocused();
  });

  test('390px 无横向溢出', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/#/topic/senior-right-cylinder-volume');
    await expect(page.getByRole('region', { name: '直圆柱体积：底面积与高互动动画' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });
});
