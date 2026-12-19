import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-ideal-lc-oscillation';

async function setSlider(locator: import('@playwright/test').Locator, value: string) {
  await locator.evaluate((element, nextValue) => {
    const input = element as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    setter?.call(input, nextValue);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}

test('LC专题展示教材来源、初态与练习', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '理想 LC 电路的电磁振荡' })).toBeVisible();
  await expect(page.getByText('OpenStax《University Physics Volume 2》§14.5 Oscillations in an LC Circuit')).toBeVisible();
  const stage = page.getByTestId('senior-ideal-lc-oscillation-2d');
  await expect(stage).toHaveAttribute('data-time-s', '0.000000');
  await expect(stage).toHaveAttribute('data-period-s', '0.628319');
  await expect(stage).toHaveAttribute('data-charge-c', '0.020000');
  await expect(stage).toHaveAttribute('data-current-a', '0.000000');
  await expect(stage).toHaveAttribute('data-capacitor-energy-j', '0.040000');
  await expect(stage).toHaveAttribute('data-inductor-energy-j', '0.000000');
  const progress = page.getByRole('slider', { name: '0–T LC 物理时间与相位进度' });
  await expect(progress).toHaveAttribute('aria-valuetext', 't=0.000 s；相位 0.00π；一个周期的 0%');
  const answers = ['0.62832', '-0.2', '−0.02 C；0.04 J；0 J；0.04 J'];
  for (const [index, answer] of answers.entries()) {
    await page.locator(`#answer-senior-ideal-lc-oscillation-${index + 1}`).fill(answer);
    await page.locator('.practice-submit').nth(index).click();
    await expect(page.getByText('答对了')).toHaveCount(index + 1);
  }
});

test('0、T/4、T/2、3T/4与T相位点保持电流符号和总能量正确', async ({ page }) => {
  await page.goto(url);
  const progress = page.getByRole('slider', { name: '0–T LC 物理时间与相位进度' });
  const stage = page.getByTestId('senior-ideal-lc-oscillation-2d');

  await setSlider(progress, '0.25');
  await expect(progress).toHaveAttribute('aria-valuetext', 't=0.157 s；相位 0.50π；一个周期的 25%');
  await expect(stage).toHaveAttribute('data-time-s', '0.157080');
  await expect(stage).toHaveAttribute('data-charge-c', '0.000000');
  await expect(stage).toHaveAttribute('data-current-a', '-0.200000');
  await expect(stage).toHaveAttribute('data-capacitor-energy-j', '0.000000');
  await expect(stage).toHaveAttribute('data-inductor-energy-j', '0.040000');
  await expect(stage).toHaveAttribute('data-energy-balance-error-j', '0.000000000');
  await expect(page.getByTestId('lc-current')).toHaveText('−0.200 A');

  await setSlider(progress, '0.5');
  await expect(stage).toHaveAttribute('data-charge-c', '-0.020000');
  await expect(stage).toHaveAttribute('data-current-a', '0.000000');
  await expect(stage).toHaveAttribute('data-capacitor-energy-j', '0.040000');
  await expect(stage).toHaveAttribute('data-inductor-energy-j', '0.000000');
  await expect(page.getByTestId('lc-top-plate-sign')).toHaveText('−');

  await setSlider(progress, '0.75');
  await expect(stage).toHaveAttribute('data-current-a', '0.200000');
  await expect(stage).toHaveAttribute('data-energy-balance-error-j', '0.000000000');

  await setSlider(progress, '1');
  await expect(progress).toHaveAttribute('aria-valuetext', 't=0.628 s；相位 2.00π；一个周期的 100%');
  await expect(stage).toHaveAttribute('data-charge-c', '0.020000');
  await expect(stage).toHaveAttribute('data-current-a', '0.000000');
  await expect(stage).toHaveAttribute('data-power-balance-error-w', '0.000000000');
});

test('改变L、C与q₀后联动周期和总能量，重置恢复默认参数', async ({ page }) => {
  await page.goto(url);
  const inductance = page.getByRole('slider', { name: '电感 L' });
  const capacitance = page.getByRole('slider', { name: '电容 C' });
  const initialCharge = page.getByRole('slider', { name: '初始电荷 q₀' });
  const stage = page.getByTestId('senior-ideal-lc-oscillation-2d');
  await setSlider(inductance, '3');
  await setSlider(capacitance, '0.004');
  await setSlider(initialCharge, '0.03');
  await expect(stage).not.toHaveAttribute('data-period-s', '0.628319');
  await expect(stage).toHaveAttribute('data-energy-balance-error-j', '0.000000000');
  await expect(stage).not.toHaveAttribute('data-capacitor-energy-j', '0.040000');
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(inductance).toHaveValue('2');
  await expect(capacitance).toHaveValue('0.005');
  await expect(initialCharge).toHaveValue('0.02');
  await expect(page.getByRole('slider', { name: '0–T LC 物理时间与相位进度' })).toHaveValue('0');
  await expect(stage).toHaveAttribute('data-period-s', '0.628319');
  await expect(stage).toHaveAttribute('data-capacitor-energy-j', '0.040000');
});

test('390px视口下LC舞台可用键盘横向查看且页面不溢出', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  const stage = page.getByRole('region', { name: /理想串联LC闭合电路/ });
  await stage.focus();
  const before = await stage.evaluate((element) => ({ scrollLeft: element.scrollLeft, scrollWidth: element.scrollWidth, clientWidth: element.clientWidth }));
  expect(before.scrollWidth).toBeGreaterThan(before.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(Math.min(before.scrollWidth - before.clientWidth, before.scrollLeft + 80));
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
