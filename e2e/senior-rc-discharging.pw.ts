import { expect, test, type Locator } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const topicId = 'senior-rc-discharging';
const url = `/#/topic/${topicId}`;
const stageTestId = 'senior-rc-discharging-2d';

async function setSlider(locator: Locator, value: string) {
  await locator.evaluate((element, nextValue) => {
    const input = element as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    setter?.call(input, nextValue);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}

const stage = (page: import('@playwright/test').Page) => page.getByTestId(stageTestId);
const progress = (page: import('@playwright/test').Page) => page.getByRole('slider', { name: '0–5τ 物理时间进度' });

test('RC 放电专题进入高中物理索引，显示公式来源与专属控制器', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '理想 RC 电路的电容放电', level: 1 })).toBeVisible();
  await expect(page.getByText('OpenStax《University Physics Volume 2》§10.5 RC Circuits')).toBeVisible();
  await expect(page.getByRole('heading', { name: '0–5τ RC 放电演示' })).toBeVisible();
  await expect(stage(page)).toHaveAttribute('data-time-s', '0.000000000');
  await expect(stage(page)).toHaveAttribute('data-charge-c', '0.010000000000');
  await expect(stage(page)).toHaveAttribute('data-capacitor-voltage-v', '10.000000000000');
  await expect(stage(page)).toHaveAttribute('data-discharge-current-a', '0.010000000000');
  await expect(stage(page)).toHaveAttribute('data-stored-energy-j', '0.050000000000');
  await expect(stage(page)).toHaveAttribute('data-energy-balance-error-j', '0.000000000000');
});

test('进度 20% 对应 1τ，并展示电容到电阻的能量转换', async ({ page }) => {
  await page.goto(url);
  await setSlider(progress(page), '0.2');
  await expect(stage(page)).toHaveAttribute('data-time-s', '1.000000000');
  await expect(stage(page)).toHaveAttribute('data-charge-c', '0.003678794412');
  await expect(stage(page)).toHaveAttribute('data-capacitor-voltage-v', '3.678794411714');
  await expect(stage(page)).toHaveAttribute('data-discharge-current-a', '0.003678794412');
  await expect(stage(page)).toHaveAttribute('data-stored-energy-j', '0.006766764162');
  await expect(stage(page)).toHaveAttribute('data-dissipated-energy-j', '0.043233235838');
  await expect(stage(page)).toHaveAttribute('data-energy-balance-error-j', '0.000000000000');
  await expect(stage(page)).toHaveAttribute('data-power-balance-error-w', '0.000000000000');
});

test('5τ 保留正的电荷、放电电流与储能尾项', async ({ page }) => {
  await page.goto(url);
  await setSlider(progress(page), '1');
  await expect(stage(page)).toHaveAttribute('data-time-s', '5.000000000');
  const residual = await stage(page).evaluate((element) => ({
    charge: Number(element.getAttribute('data-charge-c')),
    current: Number(element.getAttribute('data-discharge-current-a')),
    storedEnergy: Number(element.getAttribute('data-stored-energy-j')),
    dissipatedEnergy: Number(element.getAttribute('data-dissipated-energy-j')),
    initialEnergy: 0.05,
  }));
  expect(residual.charge).toBeGreaterThan(0);
  expect(residual.current).toBeGreaterThan(0);
  expect(residual.storedEnergy).toBeGreaterThan(0);
  expect(residual.dissipatedEnergy / residual.initialEnergy).toBeCloseTo(1 - Math.exp(-10), 9);
  await expect(page.getByText(/5τ 时仍余约 0\.674%/)).toBeVisible();
});

test('改变 R、C、V₀ 后联动 τ、状态与能量，重置恢复默认', async ({ page }) => {
  await page.goto(url);
  await setSlider(page.getByRole('slider', { name: '电阻 R' }), '2000');
  await setSlider(page.getByRole('slider', { name: '电容 C' }), '0.002');
  await setSlider(page.getByRole('slider', { name: '初始电压 V₀' }), '12');
  await setSlider(progress(page), '0.2');
  await expect(stage(page)).toHaveAttribute('data-time-constant-s', '4.000000000');
  await expect(stage(page)).toHaveAttribute('data-time-s', '4.000000000');
  await expect(stage(page)).toHaveAttribute('data-capacitor-voltage-v', '4.414553294057');
  await expect(stage(page)).toHaveAttribute('data-energy-balance-error-j', '0.000000000000');
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByRole('slider', { name: '电阻 R' })).toHaveValue('1000');
  await expect(page.getByRole('slider', { name: '电容 C' })).toHaveValue('0.001');
  await expect(page.getByRole('slider', { name: '初始电压 V₀' })).toHaveValue('10');
  await expect(progress(page)).toHaveValue('0');
  await expect(stage(page)).toHaveAttribute('data-time-constant-s', '1.000000000');
});

test('390px 窄屏可在动画内部横向查看，整页不溢出', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  const region = page.getByRole('region', { name: /理想单电阻 RC 电容放电动画；可横向滚动/ });
  const dimensions = await region.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await region.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => region.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});
