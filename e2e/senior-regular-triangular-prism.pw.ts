import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-regular-triangular-prism';

test.describe('senior regular triangular prism', () => {
  test('默认公式与参数端点正确', async ({ page }) => {
    await page.goto(url);
    await expect(page.getByRole('heading', { name: '正三棱柱的体积、侧面积与表面积', level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByTestId('regular-prism-base-area')).toContainText('6.93');
    await expect(page.getByTestId('regular-prism-volume')).toContainText('41.57');
    await expect(page.getByTestId('regular-prism-lateral-area')).toContainText('72.00');
    await expect(page.getByTestId('regular-prism-total-area')).toContainText('85.86');
    const side = page.getByRole('slider', { name: /底面边长/ });
    const height = page.getByRole('slider', { name: /柱高/ });
    await side.focus(); await page.keyboard.press('Home'); await expect(side).toHaveValue('1');
    await height.focus(); await page.keyboard.press('End'); await expect(height).toHaveValue('10');
    await expect(page.getByTestId('regular-prism-lateral-area')).toContainText('30.00');
    await side.focus(); await page.keyboard.press('End'); await expect(side).toHaveValue('8');
    await height.focus(); await page.keyboard.press('Home'); await expect(height).toHaveValue('2');
    await expect(page.getByTestId('regular-prism-lateral-area')).toContainText('48.00');
  });

  test('进度 0、50%、100% 的子棱柱截面沿侧棱移动', async ({ page }) => {
    await page.goto(url);
    const progress = page.getByRole('slider', { name: '动画进度' });
    await expect(page.locator('.timeline-control')).toContainText('讲解进度');
    await expect(page.getByRole('combobox', { name: '讲解速度' })).toBeVisible();
    await expect(page.getByTestId('prism-current-volume')).toHaveCount(0);
    await progress.fill('0.5');
    await expect(page.getByTestId('regular-prism-readout')).toContainText('20.78 cm³');
    const points = async (id: string) => (await page.getByTestId(id).getAttribute('points'))!.split(/[ ,]+/).map(Number);
    const front = await points('prism-front'); const back = await points('prism-back'); const section = await points('prism-current-section');
    section.forEach((value, index) => expect(value).toBeCloseTo((front[index] + back[index]) / 2));
    await progress.fill('1');
    expect(await points('prism-current-section')).toEqual(back);
    await expect(page.getByTestId('regular-prism-readout')).toContainText('41.57 cm³');
  });

  test('窄屏键盘、播放暂停和重置有效', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(url);
    await expect(page.getByRole('region', { name: /正三棱柱体积与表面积/ })).toBeVisible();
    expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth))).toBeLessThanOrEqual(390);
    const side = page.getByRole('slider', { name: /底面边长/ });
    const progress = page.getByRole('slider', { name: '动画进度' });
    await side.focus(); await page.keyboard.press('End'); await expect(side).toHaveValue('8');
    await page.getByRole('button', { name: '播放动画' }).click();
    await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
    await expect.poll(async () => Number(await progress.inputValue())).toBeGreaterThan(0);
    await page.getByRole('button', { name: '暂停动画' }).click();
    await page.getByRole('button', { name: '重置动画和参数' }).click();
    await expect(side).toHaveValue('4'); await expect(progress).toHaveValue('0');
    await expect(page.getByTestId('prism-current-volume')).toHaveCount(0);
  });

  test('两道练习可提交正确答案', async ({ page }) => {
    await page.goto(url);
    const questions = page.locator('.practice-question');
    await expect(questions).toHaveCount(2);
    await questions.nth(0).getByRole('textbox', { name: '练习答案' }).fill('24√3 cm³');
    await questions.nth(0).getByRole('button', { name: '检查答案' }).click();
    await expect(questions.nth(0).locator('.practice-feedback')).toContainText('答对了');
    await questions.nth(1).getByRole('textbox', { name: '练习答案' }).fill('(72+8√3) cm²');
    await questions.nth(1).getByRole('button', { name: '检查答案' }).click();
    await expect(questions.nth(1).locator('.practice-feedback')).toContainText('答对了');
  });
});
