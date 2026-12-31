import { expect, test } from '@playwright/test';

test('平均数主题在 320px 下显示 x̄ 上横线且符号与中文说明分离', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/#/topic/primary-average-meaning');
  await expect(page.getByRole('heading', { name: '平均数的意义与求平均数', level: 1 })).toBeVisible();

  const mainAccent = page.locator('.formula-card .katex-accent');
  await expect(mainAccent).toHaveCount(1);
  await expect(mainAccent).toBeVisible();
  await expect(mainAccent.locator('.accent-body .mord')).toHaveText('ˉ');

  const meanRow = page.locator('.variables-card .variable-row').filter({ hasText: '算术平均数' });
  const symbolAccent = meanRow.locator('dt .katex-accent');
  await expect(symbolAccent).toHaveCount(1);
  await expect(symbolAccent).toBeVisible();
  await expect(symbolAccent.locator('.accent-body .mord')).toHaveText('ˉ');
  const symbolBox = await meanRow.locator('dt .variable-symbol').boundingBox();
  const explanationBox = await meanRow.locator('dd').boundingBox();
  expect(symbolBox).not.toBeNull();
  expect(explanationBox).not.toBeNull();
  if (!symbolBox || !explanationBox) throw new Error('均值符号或说明区域未布局完成');
  expect(symbolBox.x + symbolBox.width).toBeLessThanOrEqual(explanationBox.x + 1);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
