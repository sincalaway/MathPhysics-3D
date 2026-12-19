import { expect, test, type Locator } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const topicId = 'senior-critical-overdamped-series-rlc-response';
const url = `/#/topic/${topicId}`;
const stageTestId = 'senior-critical-overdamped-series-rlc-response-2d';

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
const progress = (page: import('@playwright/test').Page) => page.getByRole('slider', { name: '0–5τslow RLC 物理时间进度' });

 test('专题进入课程索引，默认过阻尼状态和练习可见', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '临界与过阻尼串联 RLC 电路的自由响应' })).toBeVisible();
  await expect(page.getByText('OpenStax《University Physics Volume 2》§14.6 RLC Series Circuits')).toBeVisible();
  await expect(stage(page)).toHaveAttribute('data-regime', 'overdamped');
  await expect(stage(page)).toHaveAttribute('data-time-s', '0.000000000');
  await expect(stage(page)).toHaveAttribute('data-resistance-ohm', '40.000000000');
  await expect(stage(page)).toHaveAttribute('data-charge-c', '0.005000000');
  await expect(stage(page)).toHaveAttribute('data-current-a', '0.000000000');
  await expect(stage(page)).toHaveAttribute('data-capacitor-energy-j', '0.125000000');
  await expect(stage(page)).toHaveAttribute('data-energy-balance-error-j', '0.000000000000');
  await expect(progress(page)).toHaveAttribute('aria-valuetext', 't=0.000000 s；过阻尼；τslow=0.003732 s；进度 0%');
  for (const [index, answer] of ['1；20 Ω', '−1.839 A', '1.982 mC；−0.531 A'].entries()) {
    await page.locator(`#answer-${topicId}-${index + 1}`).fill(answer);
    await page.locator('.practice-submit').nth(index).click();
    await expect(page.getByText('答对了')).toHaveCount(index + 1);
  }
});

test('临界阻尼的重根解在一个慢时间常数处满足初值与能量平衡', async ({ page }) => {
  await page.goto(url);
  await setSlider(page.getByRole('slider', { name: '阻尼比 ζ' }), '1');
  await setSlider(progress(page), '0.2');
  await expect(stage(page)).toHaveAttribute('data-regime', 'critical');
  await expect(stage(page)).toHaveAttribute('data-time-s', '0.001000000');
  await expect(stage(page)).toHaveAttribute('data-resistance-ohm', '20.000000000');
  await expect(stage(page)).toHaveAttribute('data-charge-c', '0.003678794');
  await expect(stage(page)).toHaveAttribute('data-current-a', '-1.839397206');
  await expect(stage(page)).toHaveAttribute('data-energy-balance-error-j', '0.000000000000');
  await expect(stage(page)).toHaveAttribute('data-power-balance-error-w', '0.000000000');
  await expect(progress(page)).toHaveAttribute('aria-valuetext', 't=0.001000 s；临界阻尼；τslow=0.001000 s；进度 20%');
});

test('过阻尼响应在同一慢衰减时间常数处显示解析电荷和电流', async ({ page }) => {
  await page.goto(url);
  await setSlider(progress(page), '0.2');
  await expect(stage(page)).toHaveAttribute('data-time-s', '0.003732051');
  await expect(stage(page)).toHaveAttribute('data-charge-c', '0.001981675');
  await expect(stage(page)).toHaveAttribute('data-current-a', '-0.530986946');
  await expect(stage(page)).toHaveAttribute('data-dissipated-energy-j', '0.103955091');
  await expect(stage(page)).toHaveAttribute('data-energy-balance-error-j', '0.000000000000');
});

test('改变 L、C、ζ 与初始电荷后联动 R 和能量，重置恢复默认', async ({ page }) => {
  await page.goto(url);
  const inductance = page.getByRole('slider', { name: '电感 L' });
  const capacitance = page.getByRole('slider', { name: '电容 C' });
  const dampingRatio = page.getByRole('slider', { name: '阻尼比 ζ' });
  const initialCharge = page.getByRole('slider', { name: '初始电荷 Q₀' });
  await setSlider(inductance, '0.02');
  await setSlider(capacitance, '0.00005');
  await setSlider(dampingRatio, '2.5');
  await setSlider(initialCharge, '0.01');
  await expect(stage(page)).toHaveAttribute('data-resistance-ohm', '100.000000000');
  await expect(stage(page)).toHaveAttribute('data-charge-c', '0.010000000');
  await expect(stage(page)).toHaveAttribute('data-energy-balance-error-j', '0.000000000000');
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(inductance).toHaveValue('0.01');
  await expect(capacitance).toHaveValue('0.0001');
  await expect(dampingRatio).toHaveValue('2');
  await expect(initialCharge).toHaveValue('0.005');
  await expect(progress(page)).toHaveValue('0');
  await expect(stage(page)).toHaveAttribute('data-resistance-ohm', '40.000000000');
});

test('390px 窄屏舞台可用方向键横向查看且整页无水平溢出', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  const scrollRegion = page.getByRole('region', { name: /临界与过阻尼串联 RLC 自由响应图，可横向滚动/ });
  const dimensions = await scrollRegion.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await scrollRegion.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => scrollRegion.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});

test('播放、暂停与重置控制器按模型时间运行', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(progress(page)).not.toHaveValue('0');
  await page.getByRole('button', { name: '暂停动画' }).click();
  const pausedValue = await progress(page).inputValue();
  await page.waitForTimeout(180);
  await expect(progress(page)).toHaveValue(pausedValue);
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress(page)).toHaveValue('0');
  await expect(stage(page)).toHaveAttribute('data-time-s', '0.000000000');
});
