import { expect, test } from '@playwright/test';

test('平抛演示显示分量图例、同一比例尺和完整读数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('/#/topic/senior-horizontal-projectile');

  const graph = page.getByRole('region', { name: /平抛运动图/ });
  await expect(graph).toBeVisible();
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /水平速度 10\.00 米每秒.*图形采用同一比例尺/);
  await expect(page.getByText(/紫虚线：轨迹；青：vₓ；黄：vᵧ/)).toBeVisible();
  await expect(page.getByText(/同一比例尺：1 m ≈/)).toBeVisible();
  await expect(page.locator('.projectile-stage .senior-physics-readouts span', { hasText: '水平速度 vₓ' })).toBeVisible();
  await expect(page.locator('.projectile-stage .senior-physics-readouts span', { hasText: '竖直速度 vᵧ（向上为正）' })).toBeVisible();
  await expect(page.locator('.projectile-stage .senior-physics-note')).toContainText('灰色虚线包含从抛出点分解当前位移');

  const pageWidth = await page.evaluate(() => ({ viewport: window.innerWidth, document: document.documentElement.scrollWidth }));
  expect(pageWidth.document, JSON.stringify(pageWidth)).toBeLessThanOrEqual(pageWidth.viewport);
});

test('水平初速度调到零后不显示水平速度箭头而显示零分量说明', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 844 });
  await page.goto('/#/topic/senior-horizontal-projectile');

  const speed = page.getByRole('slider', { name: /水平初速度/ });
  await speed.fill('0');
  await speed.dispatchEvent('input');
  await expect(page.getByText('vₓ=0：无水平速度')).toBeVisible();
  await expect(page.locator('.projectile-velocity-x')).toHaveCount(0);
  await expect(page.getByText('0.00 m/s')).toHaveCount(2);
});

test('三道练习可分别提交正确答案', async ({ page }) => {
  await page.goto('/#/topic/senior-horizontal-projectile');
  for (const [id, answer] of [['senior-horizontal-projectile-1', '8'], ['senior-horizontal-projectile-2', '-9.8'], ['senior-horizontal-projectile-3', '0']]) {
    const form = page.locator('form').filter({ has: page.locator(`#answer-${id}`) });
    await form.getByLabel('练习答案').fill(answer);
    await form.getByRole('button', { name: '检查答案' }).click();
    await expect(form.getByRole('status')).toContainText('答对了');
  }
});
