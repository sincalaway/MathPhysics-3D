import { expect, test } from '@playwright/test';

const topicUrl = '/#/topic/senior-sphere-volume';

async function openTopic(page: import('@playwright/test').Page) {
  await page.goto(topicUrl);
  await expect(page).toHaveURL(/senior-sphere-volume/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
}

test.describe('senior sphere volume', () => {
  test('默认半径、参数范围与球体积总量正确', async ({ page }) => {
    await openTopic(page);

    const radius = page.getByRole('slider', { name: /半径 r/ });
    await expect(radius).toHaveValue('3');
    await expect(radius).toHaveAttribute('min', '1');
    await expect(radius).toHaveAttribute('max', '6');
    await expect(page.locator('main')).toContainText('36π');
    await expect(page.getByTestId('sphere-total-volume')).toContainText('4πr³/3');
    await expect(page.getByTestId('sphere-total-volume')).toContainText('113.10');

    await radius.focus();
    await page.keyboard.press('Home');
    await expect(radius).toHaveValue('1');
    await expect(page.getByTestId('sphere-total-volume')).toContainText('4.19');
    await page.keyboard.press('End');
    await expect(radius).toHaveValue('6');
    await expect(page.getByTestId('sphere-total-volume')).toContainText('904.78');
  });

  test('进度 0/50/100 的同心相似球体积按 p³ 变化', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openTopic(page);
    const progress = page.getByRole('slider', { name: '动画进度' });
    const solid = page.getByTestId('sphere-current-solid');

    await progress.fill('0');
    await expect(solid).toHaveCount(0);
    await expect(page.getByTestId('sphere-current-volume')).toContainText('0.00');
    await expect(page.getByTestId('sphere-volume-readout')).toContainText('p³');

    await progress.fill('0.5');
    await expect(solid).toBeVisible();
    await expect(solid).toHaveAttribute('r', '71');
    await expect(page.getByTestId('sphere-current-volume')).toContainText('14.14');
    await expect(page.getByTestId('sphere-volume-readout')).toContainText('50%');
    await expect(page.getByTestId('sphere-volume-readout')).toContainText('p³');

    await progress.fill('1');
    await expect(solid).toHaveAttribute('r', '142');
    await expect(page.getByTestId('sphere-current-volume')).toContainText('113.10');
    await expect(page.getByTestId('sphere-volume-readout')).toContainText('100%');
  });

  test('动画滑块可访问、可用键盘操作且 390px 无横向溢出', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openTopic(page);
    expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth))).toBeLessThanOrEqual(390);

    const progress = page.getByRole('slider', { name: '动画进度' });
    await expect(progress).toHaveAttribute('type', 'range');
    await expect(progress).toHaveAttribute('min', '0');
    await expect(progress).toHaveAttribute('max', '1');
    await progress.focus();
    await expect(progress).toBeFocused();
    await page.keyboard.press('Home');
    await expect(progress).toHaveValue('0');
    await page.keyboard.press('End');
    await expect(progress).toHaveValue('1');
    await expect(page.getByTestId('sphere-current-solid')).toBeVisible();
  });

  test('两道练习均可提交正确答案', async ({ page }) => {
    await openTopic(page);
    const questions = page.locator('.practice-question');
    await expect(questions).toHaveCount(2);

    await questions.nth(0).getByRole('textbox', { name: '练习答案' }).fill('36π cm³');
    await questions.nth(0).getByRole('button', { name: '检查答案' }).click();
    await expect(questions.nth(0).locator('.practice-feedback')).toContainText('答对了');

    await questions.nth(1).getByRole('textbox', { name: '练习答案' }).fill('1/8');
    await questions.nth(1).getByRole('button', { name: '检查答案' }).click();
    await expect(questions.nth(1).locator('.practice-feedback')).toContainText('答对了');
  });
});
