import { expect, test } from '@playwright/test';

test('动量主题可观察总动量为零时碰后静止的边界', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/topic/senior-momentum-conservation-inelastic-collision');
  const velocity1 = page.getByRole('slider', { name: /物体 1 碰前速度/ });
  const velocity2 = page.getByRole('slider', { name: /物体 2 碰前速度/ });
  await page.getByRole('slider', { name: /物体 2 质量/ }).fill('2');
  await velocity1.fill('4');
  await velocity2.fill('-4');
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.fill('1');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /模型碰后状态：共同运动.*碰前总动量 0\.00 千克米每秒，碰后总动量 0\.00 千克米每秒；共同速度 0\.00 米每秒/);
  await expect(page.getByText('v_f=0 m/s')).toBeVisible();
  await expect(page.getByTestId('momentum-collision-readouts')).toContainText('-8.00 kg·m/s');
  await expect(page.getByTestId('momentum-collision-readouts')).toContainText('+8.00 kg·m/s');
  await expect(page.getByTestId('momentum-collision-readouts')).toContainText('0.00 kg·m/s');
  await expect(page.getByText(/动能减少不代表总能量消失/)).toBeVisible();
});

test('动量主题可显示负共同速度并提交相向碰撞练习', async ({ page }) => {
  await page.goto('/#/topic/senior-momentum-conservation-inelastic-collision');
  await page.getByRole('slider', { name: /物体 1 质量/ }).fill('1');
  await page.getByRole('slider', { name: /物体 2 质量/ }).fill('3');
  await page.getByRole('slider', { name: /物体 1 碰前速度/ }).fill('4');
  await page.getByRole('slider', { name: /物体 2 碰前速度/ }).fill('-4');
  await page.getByRole('slider', { name: '动画进度' }).fill('1');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /共同速度 -2\.00 米每秒/);
  await expect(page.getByText('v_f=-2.00 m/s')).toBeVisible();
  const form = page.locator('form').filter({ has: page.locator('#answer-senior-momentum-conservation-inelastic-collision-2') });
  await form.getByLabel('练习答案').fill('0');
  await form.getByRole('button', { name: '检查答案' }).click();
  await expect(form.getByRole('status')).toContainText('答对了');
  const impulseForm = page.locator('form').filter({ has: page.locator('#answer-senior-momentum-conservation-inelastic-collision-3') });
  await impulseForm.getByLabel('练习答案').fill('-4');
  await impulseForm.getByRole('button', { name: '检查答案' }).click();
  await expect(impulseForm.getByRole('status')).toContainText('答对了');
});

test('默认读数显示两物体动量变化，冲量条件明确且核心公式不在窄屏裁切', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/#/topic/senior-momentum-conservation-inelastic-collision');
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  const formula = page.locator('.formula-card .formula');
  const energyLoss = page.getByTestId('momentum-energy-loss');
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const formulaBox = await formula.boundingBox();
    const mathBox = await formula.locator('.katex-display .katex').boundingBox();
    const overflow = await formula.evaluate((element) => element.scrollWidth - element.clientWidth);
    expect(formulaBox, `formula container at ${width}px`).not.toBeNull();
    expect(mathBox, `rendered equation at ${width}px`).not.toBeNull();
    expect(mathBox!.x, `equation left edge at ${width}px`).toBeGreaterThanOrEqual(formulaBox!.x - 1);
    expect(mathBox!.x + mathBox!.width, `equation right edge at ${width}px`).toBeLessThanOrEqual(formulaBox!.x + formulaBox!.width + 1);
    expect(overflow, `hidden equation overflow at ${width}px`).toBeLessThanOrEqual(1);
    const pageWidth = await page.locator('body').evaluate((element) => element.scrollWidth);
    expect(pageWidth, `page width at ${width}px`).toBeLessThanOrEqual(width);
    const lossBox = await energyLoss.boundingBox();
    const lossOverflow = await energyLoss.evaluate((element) => element.scrollWidth - element.clientWidth);
    expect(lossBox, `energy-loss card at ${width}px`).not.toBeNull();
    expect(lossBox!.x, `energy-loss card left edge at ${width}px`).toBeGreaterThanOrEqual(-1);
    expect(lossBox!.x + lossBox!.width, `energy-loss card right edge at ${width}px`).toBeLessThanOrEqual(width + 1);
    expect(lossOverflow, `energy-loss card overflow at ${width}px`).toBeLessThanOrEqual(1);
  }
  const readouts = page.getByTestId('momentum-collision-readouts');
  await expect(readouts).toContainText('-6.00 kg·m/s');
  await expect(readouts).toContainText('+6.00 kg·m/s');
  await expect(readouts).toContainText('0.00 kg·m/s');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /物体1动量变化 -6\.00.*物体2动量变化 \+6\.00.*系统动量变化 0\.00/);
  await expect(readouts).toContainText('37.50 J');
  await expect(readouts).toContainText('22.50 J');
  await expect(energyLoss).toContainText('15.00 J');
  await expect(energyLoss).toContainText('ΔK=Kᵢ−K_f=½μ(u₁−u₂)²');
  await expect(page.getByText(/只有该物体所受其他外力冲量也可忽略时/)).toBeVisible();
  await expect(page.getByRole('link', { name: /一维冲量与动量变化/ })).toBeVisible();

  await page.getByRole('slider', { name: /物体 1 碰前速度/ }).fill('2');
  await page.getByRole('slider', { name: /物体 2 碰前速度/ }).fill('2');
  await page.getByRole('slider', { name: '动画进度' }).fill('1');
  await expect(readouts.locator('div').filter({ hasText: '动能减少量 ΔK=Kᵢ−K_f' })).toContainText('0.00 J');
  await expect(energyLoss).toContainText('0.00 J');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /零相对速度边界（不表示真实碰撞）.*平动动能减少量 0\.00 焦耳/);
  await expect(page.locator('svg .momentum-cart-one')).toHaveCount(1);
  await expect(page.locator('svg .momentum-cart-two')).toHaveCount(1);
  await expect(page.locator('svg .momentum-cart-merged')).toHaveCount(0);
});

test('碰撞主题可访问性合同：具名公式组、动态 live 读数与同速 SVG 说明', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/topic/senior-momentum-conservation-inelastic-collision');

  const formulaGroup = page.getByRole('group', { name: '一维完全非弹性碰撞核心公式' });
  const readouts = page.getByTestId('momentum-collision-readouts');
  const svg = page.locator('svg[role="img"]');
  await expect(formulaGroup).toBeVisible();
  await expect(readouts).toHaveAttribute('aria-live', 'polite');
  await expect(readouts).toContainText('15.00 J');

  await page.getByRole('slider', { name: /物体 1 碰前速度/ }).fill('2');
  await page.getByRole('slider', { name: /物体 2 碰前速度/ }).fill('2');
  await page.getByRole('slider', { name: '动画进度' }).fill('1');
  await expect(readouts).toContainText('10.00 kg·m/s');
  await expect(readouts).toContainText('10.00 J');
  await expect(readouts).toContainText('0.00 J');
  await expect(svg).toHaveAttribute('aria-label', /零相对速度边界（不表示真实碰撞）.*平动动能减少量 0\.00 焦耳/);
  await expect(page.getByText('u₁=u₂：无相对运动；不表示真实碰撞')).toBeVisible();
  await expect(page.locator('svg .momentum-cart-merged')).toHaveCount(0);
});
