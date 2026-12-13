import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-rc-charging';

test('RC 主题元数据、来源和默认读数', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '理想 RC 电路的电容充电', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('OpenStax《University Physics Volume 2》§10.5 RC Circuits')).toBeVisible();
  await expect(page.getByTestId('rc-time')).toContainText('0 s = 0τ');
  await expect(page.getByTestId('rc-current')).toContainText('10.000 mA');
});

test('0/1τ/5τ aria-valuetext、R/C 改变与全部参数复位', async ({ page }) => {
  await page.goto(url);
  const progress = page.getByRole('slider', { name: '0–5τ 物理时间进度' });
  await expect(progress).toHaveAttribute('aria-valuetext', '0τ；物理时间占 5τ 的 0%');
  await progress.fill('0.2');
  await expect(progress).toHaveAttribute('aria-valuetext', '1τ；物理时间占 5τ 的 20%');
  await expect(page.getByTestId('rc-time')).toContainText('1.000 s = 1.00τ');
  await expect(page.getByTestId('rc-capacitor-voltage')).toContainText('6.321 V');
  await progress.fill('1');
  await expect(progress).toHaveAttribute('aria-valuetext', '5τ；物理时间占 5τ 的 100%');
  await expect(page.getByTestId('rc-time')).toContainText('5.000 s = 5.00τ');
  await expect(page.getByTestId('rc-capacitor-voltage')).toContainText('9.933 V');
  const resistance = page.getByRole('slider', { name: '电阻 R' });
  const capacitance = page.getByRole('slider', { name: '电容 C' });
  const voltage = page.getByRole('slider', { name: '电源 ε' });
  await resistance.fill('2000');
  await capacitance.fill('0.002');
  await voltage.fill('12');
  await expect(page.getByTestId('rc-time-constant')).toContainText('4.000 s');
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(progress).toHaveAttribute('aria-valuetext', '0τ；物理时间占 5τ 的 0%');
  await expect(resistance).toHaveValue('1000');
  await expect(capacitance).toHaveValue('0.001');
  await expect(voltage).toHaveValue('10');
  await expect(page.getByTestId('rc-time-constant')).toContainText('1.000 s');
});

test('窄屏一次 ArrowRight 精确滚动 80px 且 viewport 不滚动', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto(url);
  const stage = page.getByRole('region', { name: /理想单电源 RC 电路充电动画/ });
  await stage.focus();
  await page.evaluate(() => window.scrollTo(0, 0));
  const before = await stage.evaluate((element) => ({ scrollLeft: element.scrollLeft, scrollWidth: element.scrollWidth, clientWidth: element.clientWidth }));
  const viewportBefore = await page.evaluate(() => ({ x: window.scrollX, y: window.scrollY }));
  expect(before.scrollWidth).toBeGreaterThan(before.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(Math.min(before.scrollWidth - before.clientWidth, before.scrollLeft + 80));
  expect(await page.evaluate(() => ({ x: window.scrollX, y: window.scrollY }))).toEqual(viewportBefore);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
