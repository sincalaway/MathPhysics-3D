import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-ideal-rl-energizing';

test('RL通电专题显示来源、默认状态并可完成练习', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '理想串联 RL 电路的通电暂态' })).toBeVisible();
  await expect(page.getByText('OpenStax《University Physics Volume 2》§14.4 RL Circuits')).toBeVisible();
  const stage = page.getByTestId('senior-ideal-rl-energizing-2d');
  await expect(stage).toHaveAttribute('data-time-constant-s', '0.500000');
  await expect(stage).toHaveAttribute('data-current-a', '0.000000');
  await expect(stage).toHaveAttribute('data-inductor-voltage-v', '12.000000');
  await expect(stage).toHaveAttribute('data-inductor-energy-j', '0.000000');
  const answers = ['0.5', '12', '0.63212'];
  for (const [index, answer] of answers.entries()) {
    await page.locator(`#answer-senior-ideal-rl-energizing-${index + 1}`).fill(answer);
    await page.locator('.practice-submit').nth(index).click();
    await expect(page.getByText('答对了')).toHaveCount(index + 1);
  }
});

test('时间进度明确表示0至5τ，并联动电流、电感电压和储能', async ({ page }) => {
  await page.goto(url);
  const progress = page.getByRole('slider', { name: '0–5τ 物理时间进度' });
  const stage = page.getByTestId('senior-ideal-rl-energizing-2d');
  await expect(progress).toHaveAttribute('aria-valuetext', '0τ；物理时间占 5τ 的 0%');
  await progress.fill('0.2');
  await expect(progress).toHaveAttribute('aria-valuetext', '1τ；物理时间占 5τ 的 20%');
  await expect(stage).toHaveAttribute('data-current-a', '1.896362');
  await expect(stage).toHaveAttribute('data-resistor-voltage-v', '7.585447');
  await expect(stage).toHaveAttribute('data-inductor-voltage-v', '4.414553');
  await expect(stage).toHaveAttribute('data-inductor-energy-j', '3.596188');
  await progress.fill('1');
  await expect(progress).toHaveAttribute('aria-valuetext', '5τ；物理时间占 5τ 的 100%');
  await expect(stage).toHaveAttribute('data-current-fraction', '0.993262053');
  await expect(stage).toHaveAttribute('data-power-balance-error-w', '0.000000000');
});

test('调整R、L和电源后时间常数联动，重置恢复全部初值', async ({ page }) => {
  await page.goto(url);
  const resistance = page.getByRole('slider', { name: '电阻 R' });
  const inductance = page.getByRole('slider', { name: '电感 L' });
  const voltage = page.getByRole('slider', { name: '直流电源 ε' });
  const stage = page.getByTestId('senior-ideal-rl-energizing-2d');
  await resistance.fill('8');
  await inductance.fill('3');
  await voltage.fill('18');
  await expect(stage).toHaveAttribute('data-time-constant-s', '0.375000');
  await expect(stage).toHaveAttribute('data-steady-current-a', '2.250000');
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(resistance).toHaveValue('4');
  await expect(inductance).toHaveValue('2');
  await expect(voltage).toHaveValue('12');
  await expect(page.getByRole('slider', { name: '0–5τ 物理时间进度' })).toHaveValue('0');
  await expect(stage).toHaveAttribute('data-time-constant-s', '0.500000');
});

test('390px视口中RL动画能键盘横向查看且页面不横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  const stage = page.getByRole('region', { name: /理想串联RL电路通电暂态示意图/ });
  await stage.focus();
  const before = await stage.evaluate((element) => ({ scrollLeft: element.scrollLeft, scrollWidth: element.scrollWidth, clientWidth: element.clientWidth }));
  expect(before.scrollWidth).toBeGreaterThan(before.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(Math.min(before.scrollWidth - before.clientWidth, before.scrollLeft + 80));
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
