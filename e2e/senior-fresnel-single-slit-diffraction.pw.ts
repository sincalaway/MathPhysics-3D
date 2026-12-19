import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const topicId = 'senior-fresnel-single-slit-diffraction';
const topicUrl = `/#/topic/${topicId}`;
const stage = (page: Page) => page.getByTestId('fresnel-single-slit-stage');
const readout = (page: Page) => page.getByTestId('fresnel-single-slit-readout');
const progress = (page: Page) => page.getByRole('slider', { name: '屏上位置扫描进度' });

async function setSlider(locator: Locator, value: string) {
  await locator.evaluate((element, nextValue) => {
    const input = element as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    setter?.call(input, nextValue);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}

test('首页计数、专题入口、默认物理读数与来源可见', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
  await expect(page.locator(`a[href="#/topic/${topicId}"]`).first()).toBeVisible();

  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '单缝菲涅耳近场/过渡衍射', level: 1 })).toBeVisible();
  await expect(readout(page)).toContainText('0.727');
  await expect(readout(page)).toContainText('过渡区');
  await expect(page.getByRole('link', { name: 'NIST DLMF §7.21 Physical Applications' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'arXiv:2110.06782v2' })).toBeVisible();
});

test('默认物理读数从扫描端点开始并显示归一化强度', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(readout(page)).toContainText('-0.704 mm');
  await expect(stage(page)).toHaveAttribute('data-x-mm', '-0.703562');
  await expect(stage(page)).toHaveAttribute('data-fresnel-number', '0.72727273');
  await expect(page.getByRole('img', { name: /单缝菲涅耳近场\/过渡衍射.*不是时间/ })).toBeVisible();
});

test('波长、缝宽、屏距滑块联动更新读数和 Fresnel 数', async ({ page }) => {
  await page.goto(topicUrl);
  await setSlider(page.locator('#parameter-wavelengthNm'), '650');
  await setSlider(page.locator('#parameter-slitWidthMm'), '0.5');
  await setSlider(page.locator('#parameter-screenDistanceM'), '0.03');
  await expect(page.locator('#parameter-wavelengthNm')).toHaveValue('650');
  await expect(page.locator('#parameter-slitWidthMm')).toHaveValue('0.5');
  await expect(page.locator('#parameter-screenDistanceM')).toHaveValue('0.03');
  await expect(readout(page)).toContainText('12.821');
  await expect(readout(page)).toContainText('近场区');
});

test('进度位置扫描到中心和另一端并可复位', async ({ page }) => {
  await page.goto(topicUrl);
  await setSlider(progress(page), '0.5');
  await expect(stage(page)).toHaveAttribute('data-x-mm', '0.000000');
  await expect(readout(page)).toContainText('100.0%');
  await expect(page.getByTestId('fresnel-slit-ray')).toHaveAttribute('y1', '183');
  await expect(page.getByTestId('fresnel-slit-ray')).toHaveAttribute('y2', '183');
  await expect(stage(page)).toContainText('条带长度与明暗按采样最大值缩放');
  await setSlider(progress(page), '1');
  await expect(stage(page)).toHaveAttribute('data-x-mm', '0.703562');
  await expect(progress(page)).toHaveValue('1');

  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress(page)).toHaveValue('0');
  await expect(stage(page)).toHaveAttribute('data-x-mm', '-0.703562');
  await expect(page.locator('#parameter-wavelengthNm')).toHaveValue('550');
  await expect(page.locator('#parameter-slitWidthMm')).toHaveValue('0.2');
  await expect(page.locator('#parameter-screenDistanceM')).toHaveValue('0.1');
});

test('390px 窄屏无页面横向溢出，舞台方向键滚动且进度滑块可用', async ({ page }) => {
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
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => animationStage.evaluate((element) => element.scrollLeft)).toBe(160);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => animationStage.evaluate((element) => element.scrollLeft)).toBe(80);
  expect(await page.evaluate(() => window.scrollX)).toBe(0);
  await progress(page).focus();
  await page.keyboard.press('End');
  await expect(progress(page)).toHaveValue('1');
});

test('三个菲涅耳练习可交互核对', async ({ page }) => {
  await page.goto(topicUrl);
  const inputs = page.getByRole('textbox', { name: '练习答案' });
  await expect(inputs).toHaveCount(3);
  for (const [index, answer] of ['0.727', '|U(0,D)|²', '扫描屏上位置 x；不表示时间'].entries()) {
    await inputs.nth(index).fill(answer);
    await page.locator('.practice-submit').nth(index).click();
    await expect(page.getByText('答对了')).toHaveCount(index + 1);
  }
});

test('专题主要交互控件和图形具备可访问名称', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(page.getByRole('region', { name: '单缝菲涅耳衍射示意图；进度扫描屏上位置' })).toBeVisible();
  await expect(page.getByRole('img', { name: /单缝菲涅耳近场\/过渡衍射/ })).toBeVisible();
  await expect(progress(page)).toHaveAttribute('aria-valuetext', /位置扫描进度.*不是时间/);
  await expect(page.getByRole('button', { name: '开始屏上位置扫描' })).toBeVisible();
  await expect(page.getByLabel('位置扫描速度')).toBeVisible();
  await expect(page.getByRole('slider', { name: '波长 λ' })).toBeVisible();
  await expect(page.getByRole('slider', { name: '全缝宽 a' })).toBeVisible();
  await expect(page.getByRole('slider', { name: '屏距 D' })).toBeVisible();
  await expect(page.getByRole('button', { name: '重置动画和参数' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: '练习答案' }).first()).toHaveAttribute('placeholder', '输入数字、坐标、比或分数');
});
