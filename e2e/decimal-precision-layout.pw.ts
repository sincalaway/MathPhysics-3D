import { expect, test } from '@playwright/test';

test('小数加法精度选项在窄屏和桌面均有足够宽度且可切换', async ({ page }) => {
  await page.goto('/#/topic/primary-decimal-addition');
  const choices = page.getByRole('group', { name: '精度模式' });
  const both = choices.getByRole('button', { name: '都到百分位' });
  const mixed = choices.getByRole('button', { name: 'A 到十分位，B 到百分位' });
  const reversedMixed = choices.getByRole('button', { name: 'A 到百分位，B 到十分位' });
  const bothTenths = choices.getByRole('button', { name: '都到十分位' });
  for (const width of [320, 390, 1265]) {
    await page.setViewportSize({ width, height: 844 });
    for (const button of [both, mixed, reversedMixed, bothTenths]) {
      const box = await button.boundingBox();
      expect(box, `选项应在 ${width}px 视口可见`).not.toBeNull();
      expect(box!.width, `选项在 ${width}px 视口应足够宽`).toBeGreaterThan(100);
      expect(box!.height, `选项在 ${width}px 视口不应挤成竖排`).toBeLessThan(80);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
  await mixed.click();
  await expect(mixed).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#parameter-hundredthsA')).toHaveCount(0);
  await both.click();
  await expect(both).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#parameter-hundredthsA')).toBeVisible();
  await reversedMixed.click();
  await expect(reversedMixed).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#parameter-hundredthsA')).toBeVisible();
  await expect(page.locator('#parameter-hundredthsB')).toHaveCount(0);
  await mixed.click();
  await expect(mixed).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#parameter-hundredthsA')).toHaveCount(0);
  await expect(page.locator('#parameter-hundredthsB')).toBeVisible();
  await bothTenths.click();
  await expect(bothTenths).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#parameter-hundredthsA')).toHaveCount(0);
  await expect(page.locator('#parameter-hundredthsB')).toHaveCount(0);
  await expect(page.getByRole('img', { name: /6\.6 \+ 5\.5 = 12\.10.*加数 A、B 的百分位缺位，补 0 后计算/ })).toBeVisible();
  await expect(page.locator('.primary-animation-readout')).toContainText('完整的和12.10');
  await both.click();
  await expect(page.locator('#parameter-hundredthsA')).toBeVisible();
  await expect(page.locator('#parameter-hundredthsB')).toBeVisible();
});

test('小数减法精度选项在窄屏和桌面均有足够宽度且可切换', async ({ page }) => {
  await page.goto('/#/topic/primary-decimal-subtraction');
  const choices = page.getByRole('group', { name: '精度模式' });
  const both = choices.getByRole('button', { name: '都到百分位' });
  const mixed = choices.getByRole('button', { name: 'A 到十分位，B 到百分位' });
  const mode2 = choices.getByRole('button', { name: 'A 到百分位，B 到十分位' });
  const bothTenths = choices.getByRole('button', { name: '都到十分位' });
  for (const width of [320, 390, 1265]) {
    await page.setViewportSize({ width, height: 844 });
    for (const button of [both, mixed, mode2, bothTenths]) {
      const box = await button.boundingBox();
      expect(box, `选项应在 ${width}px 视口可见`).not.toBeNull();
      expect(box!.width, `选项在 ${width}px 视口应足够宽`).toBeGreaterThan(100);
      expect(box!.height, `选项在 ${width}px 视口不应挤成竖排`).toBeLessThan(80);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
  await mixed.click();
  await expect(mixed).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#parameter-hundredthsA')).toHaveCount(0);
  await both.click();
  await expect(both).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#parameter-hundredthsA')).toBeVisible();
  await mode2.click();
  await expect(mode2).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#parameter-hundredthsA')).toBeVisible();
  await expect(page.locator('#parameter-hundredthsB')).toHaveCount(0);
  await mixed.click();
  await expect(mixed).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#parameter-hundredthsA')).toHaveCount(0);
  await expect(page.locator('#parameter-hundredthsB')).toBeVisible();
  await bothTenths.click();
  await expect(bothTenths).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#parameter-hundredthsA')).toHaveCount(0);
  await expect(page.locator('#parameter-hundredthsB')).toHaveCount(0);
  await both.click();
  await expect(page.locator('#parameter-hundredthsA')).toHaveValue('3');
  await expect(page.locator('#parameter-hundredthsB')).toHaveValue('7');
});
