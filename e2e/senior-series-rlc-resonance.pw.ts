import { expect, test } from '@playwright/test';

const url = '/#/topic/senior-series-rlc-resonance';

async function setSlider(locator: import('@playwright/test').Locator, value: string) {
  await locator.evaluate((element, nextValue) => {
    const input = element as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    setter?.call(input, nextValue);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}

const stage = (page: import('@playwright/test').Page) => page.getByTestId('senior-series-rlc-resonance-2d');
const ratioSlider = (page: import('@playwright/test').Page) => page.getByRole('slider', { name: '驱动频率比 f/f₀' });

test('RLC 共振专题展示公式来源、默认稳态及练习', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '受迫串联 RLC 正弦稳态与共振' })).toBeVisible();
  await expect(page.getByText('OpenStax《College Physics 2e》§23.12 RLC Series AC Circuits')).toBeVisible();
  await expect(stage(page)).toHaveAttribute('data-resonant-frequency-hz', '159.154943');
  await expect(stage(page)).toHaveAttribute('data-frequency-hz', '159.154943');
  await expect(stage(page)).toHaveAttribute('data-x-l-ohm', '10.000000');
  await expect(stage(page)).toHaveAttribute('data-x-c-ohm', '10.000000');
  await expect(stage(page)).toHaveAttribute('data-impedance-ohm', '10.000000');
  await expect(stage(page)).toHaveAttribute('data-current-rms-a', '1.200000');
  await expect(stage(page)).toHaveAttribute('data-phase-type', 'resonance');
  await expect(stage(page)).toHaveAttribute('data-average-power-w', '14.400000');
  await expect(stage(page).locator('svg[role="img"]')).toHaveAttribute('aria-label', /阻抗 10\.000 欧姆.*RMS 电流 1\.200 安.*共振：电压与电流同相/);

  for (const [index, answer] of ['159.155', '0.666 A；−56.31°', '14.4'].entries()) {
    await page.locator(`#answer-senior-series-rlc-resonance-${index + 1}`).fill(answer);
    await page.locator('.practice-submit').nth(index).click();
    await expect(page.getByText('答对了')).toHaveCount(index + 1);
  }
});

test('共振以下为容性且电流超前，共振以上为感性且电压超前', async ({ page }) => {
  await page.goto(url);
  await setSlider(ratioSlider(page), '0.5');
  await expect(stage(page)).toHaveAttribute('data-net-reactance-ohm', '-15.000000');
  await expect(stage(page)).toHaveAttribute('data-phase-type', 'capacitive');
  const diagram = stage(page).locator('svg[role="img"]');
  await expect(diagram).toHaveAttribute('aria-label', /φ=−56\.31 度，容性：电流超前电源电压/);

  await setSlider(ratioSlider(page), '2');
  await expect(stage(page)).toHaveAttribute('data-net-reactance-ohm', '15.000000');
  await expect(stage(page)).toHaveAttribute('data-phase-type', 'inductive');
  await expect(diagram).toHaveAttribute('aria-label', /φ=\+56\.31 度，感性：电源电压超前电流/);
});

test('周期相位进度同步波形、旋转相量和模型时间', async ({ page }) => {
  await page.goto(url);
  const progress = page.getByRole('slider', { name: '动画进度' });
  await setSlider(progress, '0.25');
  await expect(stage(page)).toHaveAttribute('data-phase-progress', '0.250000');
  await expect(stage(page)).toHaveAttribute('data-time-s', '0.001570796');
  await expect(stage(page)).toHaveAttribute('data-source-v', '16.970562748');
  await expect(stage(page)).toHaveAttribute('data-current-a', '1.697056275');
  await expect(stage(page)).toHaveAttribute('data-kvl-error-v', '0.000000000000');
  await expect(page.getByTestId('rlc-resonance-wave-cursor')).toHaveAttribute('x1', '305');
  await expect(page.getByTestId('rlc-resonance-response-point')).toHaveAttribute('cx', '464.44');
});

test('改动 L、C 与频率比会联动共振频率和曲线，重置恢复默认参数', async ({ page }) => {
  await page.goto(url);
  const inductance = page.getByRole('slider', { name: '电感 L' });
  const capacitance = page.getByRole('slider', { name: '电容 C' });
  const resistance = page.getByRole('slider', { name: '电阻 R' });
  const sourceVoltage = page.getByRole('slider', { name: '电源电压有效值 Vᵣₘₛ' });
  const ratio = ratioSlider(page);
  const response = page.getByTestId('rlc-resonance-response-curve');
  const originalCurve = await response.getAttribute('d');

  await setSlider(inductance, '0.02');
  await setSlider(capacitance, '0.00008');
  await setSlider(resistance, '12');
  await setSlider(sourceVoltage, '18');
  await setSlider(ratio, '1.5');
  await expect(stage(page)).not.toHaveAttribute('data-resonant-frequency-hz', '159.154943');
  await expect(response).not.toHaveAttribute('d', originalCurve ?? '');

  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(inductance).toHaveValue('0.01');
  await expect(capacitance).toHaveValue('0.0001');
  await expect(resistance).toHaveValue('10');
  await expect(sourceVoltage).toHaveValue('12');
  await expect(ratio).toHaveValue('1');
  await expect(stage(page)).toHaveAttribute('data-frequency-ratio', '1.000000');
});

test('390px 窄屏舞台支持键盘横向查看且页面不产生水平溢出', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  const scrollRegion = page.getByRole('region', { name: /受迫串联 RLC 正弦稳态与共振图，可横向滚动/ });
  const dimensions = await scrollRegion.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await scrollRegion.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => scrollRegion.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});
