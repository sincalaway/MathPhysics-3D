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
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /碰后：共同运动.*碰前总动量 0\.00 千克米每秒，碰后总动量 0\.00 千克米每秒；共同速度 0\.00 米每秒/);
  await expect(page.getByText('v_f=0 m/s')).toBeVisible();
  await expect(page.getByText(/动能一般不守恒/)).toBeVisible();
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
});
