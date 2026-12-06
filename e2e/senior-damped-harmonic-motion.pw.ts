import { expect, test } from '@playwright/test';
const url = '/#/topic/senior-damped-harmonic-motion';

test('目录和阻尼专题默认状态', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText('142');
  await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText('13');
  await page.locator('#senior-physics-catalog').getByRole('link', { name: '一维水平弹簧—质点线性阻尼运动' }).click();
  await expect(page.getByRole('heading', { name: '一维水平弹簧—质点线性阻尼运动', level: 1 })).toBeVisible();
  await expect(page.getByTestId('damped-harmonic-readouts')).toContainText('无阻尼退化');
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('OpenStax《College Physics 2e》§16.7 Damped Harmonic Motion')).toBeVisible();
});

test('切换四种阻尼状态并验证临界值与零振幅', async ({ page }) => {
  await page.goto(url);
  const readouts = page.getByTestId('damped-harmonic-readouts');
  for (const label of ['0（无阻尼）', '4（欠阻尼）', '12.649（临界）', '20（过阻尼）']) {
    await page.getByRole('button', { name: label }).click();
    await expect(readouts).toContainText(label.includes('无阻尼') ? '无阻尼退化' : label.includes('欠阻尼') ? '欠阻尼' : label.includes('临界') ? '临界阻尼' : '过阻尼');
  }
  await page.getByRole('slider', { name: /初位移/ }).fill('0');
  await expect(readouts).toContainText('0.000 m · 0');
});

test('时间端点、播放重置和键盘横向浏览可访问', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 }); await page.goto(url);
  const progress = page.getByRole('slider', { name: '动画进度' }); await progress.fill('1'); await progress.dispatchEvent('input');
  await expect(readouts(page)).toContainText('100%');
  await page.getByRole('button', { name: '重置动画和参数' }).click(); await expect(progress).toHaveValue('0');
  const stage = page.getByRole('region', { name: /线性阻尼运动图/ }); await stage.focus(); const before = await stage.evaluate((el) => el.scrollLeft); await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((el) => el.scrollLeft)).toBeGreaterThan(before);
  const size = await stage.evaluate((el) => ({ clientWidth: el.clientWidth, scrollWidth: el.scrollWidth })); expect(size.scrollWidth).toBeGreaterThan(size.clientWidth); expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
function readouts(page: import('@playwright/test').Page) { return page.getByTestId('damped-harmonic-readouts'); }
