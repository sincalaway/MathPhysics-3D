import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-ideal-transformer';

test('理想变压器详情页显示来源、默认RMS读数并支持练习', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '理想变压器：匝数比、电压与电流' })).toBeVisible();
  const stage = page.getByTestId('senior-ideal-transformer-2d');
  await expect(stage).toHaveAttribute('data-turns-ratio', '0.125000');
  await expect(stage).toHaveAttribute('data-secondary-voltage-rms-v', '15.000000');
  await expect(stage).toHaveAttribute('data-secondary-current-rms-a', '1.250000');
  await expect(stage).toHaveAttribute('data-primary-current-rms-a', '0.156250');
  await expect(stage).toHaveAttribute('data-input-power-w', '18.750000');
  await expect(stage).toHaveAttribute('data-output-power-w', '18.750000');
  await expect(stage).toHaveAttribute('data-power-balance-error-w', '0.000000000');
  await expect(page.getByRole('img', { name: /理想变压器/ })).toBeVisible();
  await expect(page.getByRole('listitem').filter({ hasText: '稳态直流没有持续变化磁通' })).toBeVisible();

  const answers = ['15', '75', '0.15625'];
  for (const [index, answer] of answers.entries()) {
    await page.locator(`#answer-senior-ideal-transformer-${index + 1}`).fill(answer);
    await page.locator('.practice-submit').nth(index).click();
    await expect(page.getByText('答对了')).toHaveCount(index + 1);
  }
});

test('调整匝数后电压和电流反向变化，平均有功功率守恒', async ({ page }) => {
  await page.goto(url);
  const stage = page.getByTestId('senior-ideal-transformer-2d');
  await page.getByRole('slider', { name: '次级匝数 Nₛ' }).fill('50');
  await expect(stage).toHaveAttribute('data-turns-ratio', '0.250000');
  await expect(stage).toHaveAttribute('data-secondary-voltage-rms-v', '30.000000');
  await expect(stage).toHaveAttribute('data-secondary-current-rms-a', '2.500000');
  await expect(stage).toHaveAttribute('data-primary-current-rms-a', '0.625000');
  await expect(stage).toHaveAttribute('data-input-power-w', '75.000000');
  await expect(stage).toHaveAttribute('data-output-power-w', '75.000000');

  await page.getByRole('slider', { name: '初级匝数 Nₚ' }).fill('50');
  await expect(stage).toHaveAttribute('data-turns-ratio', '1.000000');
  await expect(stage).toHaveAttribute('data-secondary-voltage-rms-v', '120.000000');
  await expect(stage).toHaveAttribute('data-secondary-current-rms-a', '10.000000');
  await expect(stage).toHaveAttribute('data-primary-current-rms-a', '10.000000');
  await expect(stage).toHaveAttribute('data-output-power-w', '1200.000000');
});

test('相位进度改变瞬时值与磁通方向，但不改变RMS读数', async ({ page }) => {
  await page.goto(url);
  const stage = page.getByTestId('senior-ideal-transformer-2d');
  const phase = page.getByRole('slider', { name: '动画进度' });
  await phase.fill('0.25');
  await expect(stage).toHaveAttribute('data-instant-primary-voltage-v', '169.705627');
  await expect(stage).toHaveAttribute('data-instant-secondary-voltage-v', '21.213203');
  await expect(stage).toHaveAttribute('data-flux-direction', '零');
  await expect(stage).toHaveAttribute('data-secondary-voltage-rms-v', '15.000000');

  await phase.fill('0.75');
  await expect(stage).toHaveAttribute('data-instant-primary-voltage-v', '-169.705627');
  await expect(stage).toHaveAttribute('data-instant-secondary-voltage-v', '-21.213203');
  await expect(stage).toHaveAttribute('data-instant-secondary-current-a', '-1.767767');
  await expect(stage).toHaveAttribute('data-flux-direction', '零');

  await phase.fill('0.5');
  await expect(stage).toHaveAttribute('data-instant-primary-voltage-v', '0.000000');
  await expect(stage).toHaveAttribute('data-flux-direction', '反向');
  await expect(stage).toHaveAttribute('data-secondary-voltage-rms-v', '15.000000');
});

test('390px视口中变压器图可访问并能用键盘横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  const stage = page.getByTestId('senior-ideal-transformer-2d');
  await expect(stage).toHaveAttribute('aria-label', /可横向滚动/);
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await stage.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await expect(stage.getByRole('img', { name: /理想变压器/ })).toBeVisible();
});
