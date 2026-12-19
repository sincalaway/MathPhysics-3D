import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const topicId = 'senior-young-double-slit-interference';
const topicUrl = `/#/topic/${topicId}`;
const topicHash = `#/topic/${topicId}`;
const stage = (page: Page) => page.getByTestId('young-double-slit-stage');
const readout = (page: Page) => page.getByTestId('young-double-slit-readout');
const progress = (page: Page) => page.getByRole('slider', { name: '动画进度' });

async function setSlider(locator: Locator, value: string) {
  await locator.evaluate((element, nextValue) => {
    const input = element as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    setter?.call(input, nextValue);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}

test('首页计数、专题入口、默认读数和来源可见', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
  await expect(page.locator(`a[href="${topicHash}"]`).last()).toBeVisible();

  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '杨氏双缝干涉：路差、亮暗纹与小角条纹', level: 1 })).toBeVisible();
  await expect(readout(page)).toContainText('-6.60 mm');
  await expect(readout(page)).toContainText('亮纹附近');
  await expect(page.getByRole('img', { name: /初相位为零/ })).toBeVisible();
  await expect(page.getByText(/OpenStax.*Young.?s Double Slit Experiment/)).toBeVisible();
});

test('改变 λ、d、D 后精确路差和远场近似数值随参数更新', async ({ page }) => {
  await page.goto(topicUrl);
  await setSlider(page.locator('#parameter-wavelengthNm'), '650');
  await setSlider(page.locator('#parameter-slitSeparationMm'), '1');
  await setSlider(page.locator('#parameter-screenDistanceM'), '2');
  await setSlider(progress(page), '1');

  await expect(page.locator('#parameter-wavelengthNm')).toHaveValue('650');
  await expect(page.locator('#parameter-slitSeparationMm')).toHaveValue('1');
  await expect(page.locator('#parameter-screenDistanceM')).toHaveValue('2');
  await expect(readout(page)).toContainText('6.60 mm');
  const values = await stage(page).evaluate((element) => ({
    y: Number(element.getAttribute('data-y-mm')),
    exact: Number(element.getAttribute('data-exact-path-difference-m')),
    far: Number(element.getAttribute('data-far-path-difference-m')),
    intensity: Number(element.getAttribute('data-intensity')),
  }));
  expect(values.y).toBeCloseTo(6.6, 3);
  expect(values.exact).toBeGreaterThan(0);
  expect(values.far).toBeGreaterThan(0);
  expect(values.exact).toBeCloseTo(values.far, 8);
  expect(values.intensity).toBeGreaterThanOrEqual(0);
  expect(values.intensity).toBeLessThanOrEqual(1);

  await setSlider(progress(page), '0.5');
  await expect(readout(page)).toContainText('0.00 mm');
  await expect(readout(page)).toContainText('100.0%');
  await expect(stage(page)).toHaveAttribute('data-exact-path-difference-m', '0.00000000e+0');
});

test('参数和进度滑块覆盖边界，重置后恢复默认状态', async ({ page }) => {
  await page.goto(topicUrl);
  const wavelength = page.locator('#parameter-wavelengthNm');
  const slit = page.locator('#parameter-slitSeparationMm');
  const distance = page.locator('#parameter-screenDistanceM');

  await wavelength.press('End');
  await slit.press('Home');
  await distance.press('End');
  await progress(page).press('End');
  await expect(wavelength).toHaveValue('650');
  await expect(slit).toHaveValue('0.2');
  await expect(distance).toHaveValue('2');
  await expect(progress(page)).toHaveValue('1');
  await expect(stage(page)).toHaveAttribute('data-y-mm', '6.600');

  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(wavelength).toHaveValue('550');
  await expect(slit).toHaveValue('0.5');
  await expect(distance).toHaveValue('1');
  await expect(progress(page)).toHaveValue('0');
  await expect(stage(page)).toHaveAttribute('data-y-mm', '-6.600');
  await expect(readout(page)).toContainText('-6.60 mm');
});

test('390px 窄屏无页面横向溢出，舞台和滑块可用键盘操作', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

  const animationStage = stage(page);
  const dimensions = await animationStage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await animationStage.focus();
  await expect(animationStage).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => animationStage.evaluate((element) => element.scrollLeft)).toBe(80);
  expect(await page.evaluate(() => window.scrollX)).toBe(0);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => animationStage.evaluate((element) => element.scrollLeft)).toBe(160);
  expect(await page.evaluate(() => window.scrollX)).toBe(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => animationStage.evaluate((element) => element.scrollLeft)).toBe(80);
  expect(await page.evaluate(() => window.scrollX)).toBe(0);

  await progress(page).focus();
  await page.keyboard.press('End');
  await expect(progress(page)).toHaveValue('1');
  await page.keyboard.press('Home');
  await expect(progress(page)).toHaveValue('0');
});

test('三道杨氏双缝练习可交互核对', async ({ page }) => {
  await page.goto(topicUrl);
  const answers = ['1.10', '2.20', '亮纹'];
  const inputs = page.getByRole('textbox', { name: '练习答案' });
  await expect(inputs).toHaveCount(3);
  for (const [index, answer] of answers.entries()) {
    await inputs.nth(index).fill(answer);
    await page.locator('.practice-submit').nth(index).click();
    await expect(page.getByText('答对了')).toHaveCount(index + 1);
  }
});
