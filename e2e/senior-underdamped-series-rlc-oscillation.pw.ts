import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-underdamped-series-rlc-oscillation';

async function setSlider(locator: import('@playwright/test').Locator, value: string) {
  await locator.evaluate((element, nextValue) => {
    const input = element as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    setter?.call(input, nextValue);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}

test('RLC专题展示来源、欠阻尼默认状态与练习题', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '欠阻尼串联 RLC 电路的自由振荡' })).toBeVisible();
  await expect(page.getByText('OpenStax《University Physics Volume 2》§14.6 RLC Series Circuits')).toBeVisible();
  const stage = page.getByTestId('senior-underdamped-series-rlc-oscillation-2d');
  await expect(stage).toHaveAttribute('data-time-s', '0.000000000');
  await expect(stage).toHaveAttribute('data-period-s', '0.006314839');
  await expect(stage).toHaveAttribute('data-charge-c', '0.005000000');
  await expect(stage).toHaveAttribute('data-current-a', '0.000000000');
  await expect(stage).toHaveAttribute('data-capacitor-energy-j', '0.125000000');
  await expect(stage).toHaveAttribute('data-dissipated-energy-j', '0.000000000');
  const progress = page.getByRole('slider', { name: '0–5Td RLC 物理时间与阻尼相位进度' });
  await expect(progress).toHaveAttribute('aria-valuetext', 't=0.000000 s；阻尼相位 0.00π；0.00 个阻尼周期；进度 0%');
  const answers = ['994.987', '0.00631', '0.28281'];
  for (const [index, answer] of answers.entries()) {
    await page.locator(`#answer-senior-underdamped-series-rlc-oscillation-${index + 1}`).fill(answer);
    await page.locator('.practice-submit').nth(index).click();
    await expect(page.getByText('答对了')).toHaveCount(index + 1);
  }
});

test('四分之一阻尼周期的电流负号、能量耗散及平衡正确', async ({ page }) => {
  await page.goto(url);
  const progress = page.getByRole('slider', { name: '0–5Td RLC 物理时间与阻尼相位进度' });
  const stage = page.getByTestId('senior-underdamped-series-rlc-oscillation-2d');
  await setSlider(progress, '0.05');
  await expect(progress).toHaveAttribute('aria-valuetext', 't=0.001579 s；阻尼相位 0.50π；0.25 个阻尼周期；进度 5%');
  await expect(stage).toHaveAttribute('data-time-s', '0.001578710');
  await expect(stage).toHaveAttribute('data-charge-c', '0.000429131');
  await expect(stage).toHaveAttribute('data-current-a', '-4.291310266');
  await expect(stage).toHaveAttribute('data-dissipated-energy-j', '0.032002514');
  await expect(page.getByTestId('rlc-current')).toHaveText('−4.291 A');
  await expect(stage).toHaveAttribute('data-energy-balance-error-j', '0.000000000000');
  await expect(stage).toHaveAttribute('data-power-balance-error-w', '0.000000000');
});

test('半周期与五周期读数体现衰减、累计耗散和有限时间尾项', async ({ page }) => {
  await page.goto(url);
  const progress = page.getByRole('slider', { name: '0–5Td RLC 物理时间与阻尼相位进度' });
  const stage = page.getByTestId('senior-underdamped-series-rlc-oscillation-2d');
  await setSlider(progress, '0.1');
  await expect(stage).toHaveAttribute('data-current-a', '0.000000000');
  await expect(stage).toHaveAttribute('data-charge-c', '-0.003646238');
  await expect(stage).toHaveAttribute('data-dissipated-energy-j', '0.058524740');
  await setSlider(progress, '1');
  await expect(stage).toHaveAttribute('data-time-s', '0.031574194');
  const storedEnergy = Number(await stage.getAttribute('data-stored-energy-j'));
  const dissipatedEnergy = Number(await stage.getAttribute('data-dissipated-energy-j'));
  expect(storedEnergy).toBeGreaterThan(0);
  expect(storedEnergy).toBeLessThan(0.001);
  expect(dissipatedEnergy).toBeGreaterThan(0.12);
  expect(dissipatedEnergy).toBeCloseTo(0.125 - storedEnergy, 8);
  await expect(page.getByTestId('rlc-stored-energy')).toHaveText('0.000226 J');
  await expect(page.getByText(/有限 5T.*仍保留非零储能/)).toBeVisible();
});

test('修改参数联动阻尼比和周期，重置恢复默认欠阻尼参数', async ({ page }) => {
  await page.goto(url);
  const inductance = page.getByRole('slider', { name: '电感 L' });
  const capacitance = page.getByRole('slider', { name: '电容 C' });
  const resistance = page.getByRole('slider', { name: '电阻 R' });
  const initialCharge = page.getByRole('slider', { name: '初始电荷 Q₀' });
  const stage = page.getByTestId('senior-underdamped-series-rlc-oscillation-2d');
  await setSlider(inductance, '0.01');
  await setSlider(capacitance, '0.0001');
  await setSlider(resistance, '5');
  await setSlider(initialCharge, '0.01');
  await expect(stage).not.toHaveAttribute('data-period-s', '0.006314839');
  await expect(page.getByTestId('rlc-damping-ratio')).toHaveText('0.2500');
  await expect(stage).toHaveAttribute('data-energy-balance-error-j', '0.000000000000');
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(inductance).toHaveValue('0.01');
  await expect(capacitance).toHaveValue('0.0001');
  await expect(resistance).toHaveValue('2');
  await expect(initialCharge).toHaveValue('0.005');
  await expect(progressSlider(page)).toHaveValue('0');
  await expect(stage).toHaveAttribute('data-period-s', '0.006314839');
});

function progressSlider(page: import('@playwright/test').Page) {
  return page.getByRole('slider', { name: '0–5Td RLC 物理时间与阻尼相位进度' });
}

test('390px窄屏舞台可键盘横向查看，页面本身不横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  const stage = page.getByRole('region', { name: /欠阻尼串联 RLC 自由振荡图/ });
  await stage.focus();
  const before = await stage.evaluate((element) => ({ scrollLeft: element.scrollLeft, scrollWidth: element.scrollWidth, clientWidth: element.clientWidth }));
  expect(before.scrollWidth).toBeGreaterThan(before.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(Math.min(before.scrollWidth - before.clientWidth, before.scrollLeft + 80));
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
