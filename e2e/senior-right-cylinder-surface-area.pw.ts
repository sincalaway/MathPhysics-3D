import { expect, test } from '@playwright/test';

test.describe('senior right cylinder surface area', () => {
  test('入口、draft、数据、参数变化、进度和键盘可操作', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: /直圆柱侧面积与表面积/ }).first()).toBeVisible();
    await page.locator('a.topic-card').filter({ hasText: '直圆柱侧面积与表面积' }).click();
    await expect(page).toHaveURL(/senior-right-cylinder-surface-area/);
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByText('OpenStax Contemporary Mathematics')).toBeVisible();
    await expect(page.getByTestId('right-cylinder-lateral-area')).toContainText('75.40');
    await expect(page.getByTestId('right-cylinder-total-surface-area')).toContainText('100.53');
    const radius = page.getByLabel('底面半径 r（演示范围）');
    await radius.focus();
    await page.keyboard.press('End');
    await expect(radius).toHaveValue('5');
    await radius.fill('3');
    await expect(page.getByTestId('right-cylinder-total-surface-area')).toContainText('169.65');
    const progress = page.getByLabel('动画进度');
    await progress.focus();
    await page.keyboard.press('End');
    await expect(page.getByTestId('right-cylinder-current-surface-area')).toContainText('100%');
    await expect(progress).toHaveValue('1');
    const stage = page.getByRole('region', { name: '直圆柱表面积：侧面展开与两个圆底面互动动画' });
    await stage.focus();
    await expect(stage).toBeFocused();
  });

  test('390px 无横向溢出', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/#/topic/senior-right-cylinder-surface-area');
    await expect(page.getByRole('region', { name: '直圆柱表面积：侧面展开与两个圆底面互动动画' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });

  test('参数与展开进度端点、半程读数及刷新深链', async ({ page }) => {
    await page.goto('/#/topic/senior-right-cylinder-surface-area');
    const radius = page.getByRole('slider', { name: '底面半径 r（演示范围）' });
    const height = page.getByRole('slider', { name: '圆柱高 h（演示范围）' });
    const progress = page.getByRole('slider', { name: '动画进度' });
    await radius.focus(); await page.keyboard.press('Home');
    await height.focus(); await page.keyboard.press('End');
    await expect(radius).toHaveValue('1'); await expect(height).toHaveValue('10');
    await progress.fill('0.5');
    await expect(page.getByTestId('right-cylinder-current-surface-area')).toContainText('已展开侧面积 31.42 cm²');
    await expect(page.getByTestId('right-cylinder-total-surface-area')).toContainText('69.12');
    await progress.focus(); await page.keyboard.press('Home');
    await expect(page.getByTestId('right-cylinder-current-surface-area')).toContainText('已展开侧面积 0.00 cm²');
    await page.reload();
    await expect(page.getByRole('heading', { name: '直圆柱侧面积与表面积', level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  });

  test('两道练习可提交正确答案', async ({ page }) => {
    await page.goto('/#/topic/senior-right-cylinder-surface-area');
    const questions = page.locator('.practice-question');
    await expect(questions).toHaveCount(2);
    await expect(questions.nth(0).getByRole('textbox', { name: '练习答案' })).toHaveAttribute('inputmode', 'text');
    await questions.nth(0).getByRole('textbox', { name: '练习答案' }).fill('8π cm²');
    await questions.nth(0).getByRole('button', { name: '检查答案' }).click();
    await expect(questions.nth(0).locator('.practice-feedback')).toContainText('答对了');
    await questions.nth(1).getByRole('textbox', { name: '练习答案' }).fill('32π cm²');
    await questions.nth(1).getByRole('button', { name: '检查答案' }).click();
    await expect(questions.nth(1).locator('.practice-feedback')).toContainText('答对了');
  });
});
