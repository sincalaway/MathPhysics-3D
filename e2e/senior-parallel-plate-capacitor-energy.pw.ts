import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-parallel-plate-capacitor-energy';
const stage = (page: import('@playwright/test').Page) => page.getByTestId('senior-parallel-plate-capacitor-2d');

test('默认静态结果、草稿和零电压', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '理想平行板电容器的电容与储能' })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(stage(page).getByTestId('capacitor-capacitance')).toHaveText('885.419 pF');
  await expect(stage(page).getByTestId('capacitor-charge')).toHaveText('8.854 nC');
  await expect(stage(page).getByTestId('capacitor-energy')).toHaveText('44.271 nJ');
  await expect(stage(page).getByTestId('capacitor-field')).toHaveText('10000.000 V/m');
  await expect(stage(page).getByRole('img')).toHaveAccessibleName(/电场从正板指向负板/);
  await page.getByRole('slider', { name: '电势差 V' }).fill('0');
  await expect(stage(page).getByTestId('capacitor-capacitance')).toHaveText('885.419 pF');
  await expect(stage(page).getByTestId('capacitor-energy')).toHaveText('0 nJ');
  await expect(stage(page).getByTestId('capacitor-field-arrow')).toHaveCount(0);
  await expect(stage(page).getByTestId('capacitor-positive-sign')).toHaveCount(0);
  await expect(stage(page).getByRole('img')).toHaveAccessibleName(/电场为零，无极板电荷/);
  await expect(stage(page).getByTestId('capacitor-positive-plate')).toHaveAttribute('fill', '#8492a3');
  await expect(stage(page).getByTestId('capacitor-negative-plate')).toHaveAttribute('fill', '#8492a3');
  await expect(stage(page)).toContainText('V=0');
});

test('面积、间距、电压与物理读数联动', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('slider', { name: '极板面积 A' }).fill('0.2');
  await expect(stage(page).getByTestId('capacitor-capacitance')).toHaveText('1770.838 pF');
  await page.getByRole('slider', { name: '板间距离 d' }).fill('2');
  await expect(stage(page).getByTestId('capacitor-capacitance')).toHaveText('885.419 pF');
  await page.getByRole('slider', { name: '电势差 V' }).fill('20');
  await expect(stage(page).getByTestId('capacitor-charge')).toHaveText('17.708 nC');
  await expect(stage(page).getByTestId('capacitor-energy')).toHaveText('177.084 nJ');
  await expect(stage(page).getByTestId('capacitor-field')).toHaveText('10000.000 V/m');
  const arrow = stage(page).getByTestId('capacitor-field-arrow').first();
  expect(Number(await arrow.getAttribute('x1'))).toBeLessThan(Number(await arrow.getAttribute('x2')));
  await expect(arrow.locator('..')).toHaveAttribute('stroke', '#70d8c0');
});

test('静态模型隐藏时间控件并可重置参数', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('button', { name: '播放动画' })).toHaveCount(0);
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveCount(0);
  await expect(page.getByRole('group', { name: '画质' })).toHaveCount(0);
  await page.getByRole('slider', { name: '电势差 V' }).fill('30');
  await page.getByRole('button', { name: '重置参数' }).click();
  await expect(page.getByRole('slider', { name: '电势差 V' })).toHaveValue('10');
  await expect(stage(page).getByTestId('capacitor-energy')).toHaveText('44.271 nJ');
});

test('窄屏可访问与键盘横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  const s = stage(page);
  await expect(s).toHaveAttribute('aria-label', /可横向滚动/);
  await s.focus();
  const { before, maxScrollLeft } = await s.evaluate((el) => ({ before: el.scrollLeft, maxScrollLeft: el.scrollWidth - el.clientWidth }));
  expect(maxScrollLeft).toBeGreaterThan(before);
  await page.keyboard.press('ArrowRight');
  expect(await s.evaluate((el) => el.scrollLeft)).toBe(Math.min(maxScrollLeft, before + 80));
  await expect(s.getByTestId('capacitor-field-arrow')).toHaveCount(4);
});
