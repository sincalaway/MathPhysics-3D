import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-ideal-rl-discharging';

async function setSlider(locator: import('@playwright/test').Locator, value: string) {
  await locator.evaluate((element, nextValue) => {
    const input = element as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    setter?.call(input, nextValue);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}

test('RL断电专题显示来源、闭合回路、默认值并完成练习', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '理想串联 RL 电路的断电暂态' })).toBeVisible();
  await expect(page.getByText('OpenStax《University Physics Volume 2》§14.4 RL Circuits')).toBeVisible();
  const stage = page.getByTestId('senior-ideal-rl-discharging-2d');
  await expect(stage).toHaveAttribute('data-time-constant-s', '0.500000');
  await expect(stage).toHaveAttribute('data-current-a', '3.000000');
  await expect(stage).toHaveAttribute('data-inductor-voltage-v', '-12.000000');
  await expect(stage).toHaveAttribute('data-induced-emf-v', '12.000000');
  await expect(stage).toHaveAttribute('data-initial-energy-j', '9.000000');
  const answers = ['0.5', '0.00674', '0.86466'];
  for (const [index, answer] of answers.entries()) {
    await page.locator(`#answer-senior-ideal-rl-discharging-${index + 1}`).fill(answer);
    await page.locator('.practice-submit').nth(index).click();
    await expect(page.getByText('答对了')).toHaveCount(index + 1);
  }
});

test('0–5τ物理时间联动电流、双电压极性、储能和累计耗散', async ({ page }) => {
  await page.goto(url);
  const progress = page.getByRole('slider', { name: '0–5τ 物理时间进度' });
  const stage = page.getByTestId('senior-ideal-rl-discharging-2d');
  await expect(progress).toHaveAttribute('aria-valuetext', '0τ；物理时间占 5τ 的 0%');
  await setSlider(progress, '0.2');
  await expect(progress).toHaveAttribute('aria-valuetext', '1τ；物理时间占 5τ 的 20%');
  await expect(stage).toHaveAttribute('data-current-a', '1.103638');
  await expect(stage).toHaveAttribute('data-resistor-voltage-v', '4.414553');
  await expect(stage).toHaveAttribute('data-inductor-voltage-v', '-4.414553');
  await expect(stage).toHaveAttribute('data-induced-emf-v', '4.414553');
  await expect(stage).toHaveAttribute('data-inductor-energy-j', '1.218018');
  await expect(stage).toHaveAttribute('data-dissipated-energy-j', '7.781982');
  await expect(stage).toHaveAttribute('data-energy-balance-error-j', '0.000000000');
  await setSlider(progress, '1');
  await expect(progress).toHaveAttribute('aria-valuetext', '5τ；物理时间占 5τ 的 100%');
  await expect(stage).toHaveAttribute('data-current-fraction', '0.006737947');
  await expect(stage).toHaveAttribute('data-energy-fraction', '0.000045400');
  await expect(stage).toHaveAttribute('data-power-balance-error-w', '0.000000000');
});

test('调整R、L和初始电流后衰减常数联动，重置恢复初值', async ({ page }) => {
  await page.goto(url);
  const resistance = page.getByRole('slider', { name: '电阻 R' });
  const inductance = page.getByRole('slider', { name: '电感 L' });
  const initialCurrent = page.getByRole('slider', { name: '初始电流 I₀' });
  const stage = page.getByTestId('senior-ideal-rl-discharging-2d');
  await setSlider(resistance, '8');
  await setSlider(inductance, '3');
  await setSlider(initialCurrent, '4');
  await expect(stage).toHaveAttribute('data-time-constant-s', '0.375000');
  await expect(stage).toHaveAttribute('data-initial-energy-j', '24.000000');
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(resistance).toHaveValue('4');
  await expect(inductance).toHaveValue('2');
  await expect(initialCurrent).toHaveValue('3');
  await expect(page.getByRole('slider', { name: '0–5τ 物理时间进度' })).toHaveValue('0');
  await expect(stage).toHaveAttribute('data-time-constant-s', '0.500000');
});

test('390px视口中闭合RL动画能键盘横向查看且页面不横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  const stage = page.getByRole('region', { name: /电源已断开，电阻与电感仍构成闭合回路/ });
  await stage.focus();
  const before = await stage.evaluate((element) => ({ scrollLeft: element.scrollLeft, scrollWidth: element.scrollWidth, clientWidth: element.clientWidth }));
  expect(before.scrollWidth).toBeGreaterThan(before.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(Math.min(before.scrollWidth - before.clientWidth, before.scrollLeft + 80));
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
