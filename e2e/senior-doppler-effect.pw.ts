import { expect, test, type Locator } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const topicId = 'senior-doppler-effect';
const url = `/#/topic/${topicId}`;
const stageTestId = 'senior-doppler-effect-2d';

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
const progress = (page: import('@playwright/test').Page) => page.getByRole('slider', { name: '讲解进度' });

test('多普勒专题进入课程索引，默认波长、接收频率和练习可见', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
  await expect(page.locator('a[href="#/topic/senior-doppler-effect"]').last()).toBeVisible();

  await page.goto(url);
  await expect(page.getByRole('heading', { name: '静止介质中的一维声波多普勒效应' })).toBeVisible();
  await expect(page.getByRole('heading', { name: '多普勒效应讲解' })).toBeVisible();
  await expect(page.getByText('OpenStax《University Physics Volume 1》§17.7 The Doppler Effect')).toBeVisible();
  await expect(stage(page)).toHaveAttribute('data-step', '0');
  await expect(stage(page)).toHaveAttribute('data-forward-wavelength-m', /0\.711363636/);
  await expect(stage(page)).toHaveAttribute('data-observed-frequency-hz', /496\.230031/);
  await expect(stage(page)).toHaveAttribute('data-frequency-shift-hz', /56\.230031/);
  await expect(page.getByTestId('doppler-readouts')).toContainText('0.711 m');
  await expect(page.getByTestId('doppler-readouts')).toContainText('496.23 Hz');
  await expect(progress(page)).toHaveAttribute('aria-valuetext', '第 1 步，共 4 步；讲解进度 0%');
  for (const [index, answer] of ['482.173', '478.484'].entries()) {
    await page.locator(`#answer-${topicId}-${index + 1}`).fill(answer);
    await page.locator('.practice-submit').nth(index).click();
    await expect(page.getByText('答对了')).toHaveCount(index + 1);
  }
});

test('分别改变声源和观察者速度时，波长、相对遇波率与频移符号一致', async ({ page }) => {
  await page.goto(url);
  const sourceSpeed = page.getByRole('slider', { name: '声源带符号速度 vₛ' });
  const observerSpeed = page.getByRole('slider', { name: '观察者带符号速度 vₒ' });

  await setSlider(sourceSpeed, '-30');
  await setSlider(observerSpeed, '0');
  await expect(page.getByTestId('doppler-source-motion')).toHaveAttribute('data-direction', 'left');
  await expect(page.getByTestId('doppler-observer-motion')).toHaveAttribute('data-direction', 'stationary');
  await expect(stage(page)).toHaveAttribute('data-wavefront-spacing-ratio', /1\.087463/);
  await expect(stage(page)).toHaveAttribute('data-observed-frequency-hz', /404\.611260/);
  await expect(page.getByTestId('doppler-readouts')).toContainText('404.61 Hz');

  await setSlider(sourceSpeed, '0');
  await setSlider(observerSpeed, '-30');
  await expect(page.getByTestId('doppler-source-motion')).toHaveAttribute('data-direction', 'stationary');
  await expect(page.getByTestId('doppler-observer-motion')).toHaveAttribute('data-direction', 'left');
  await expect(stage(page)).toHaveAttribute('data-observed-frequency-hz', /478\.483965/);
  await expect(page.getByTestId('doppler-readouts')).toContainText('478.48 Hz');
});

test('四步讲解进度与声波物理时间区分，并可重置', async ({ page }) => {
  await page.goto(url);
  const lectureProgress = progress(page);
  await setSlider(lectureProgress, '0.75');
  await expect(stage(page)).toHaveAttribute('data-step', '3');
  await expect(page.getByTestId('doppler-explanation')).toContainText('fₒ=(v−vₒ)/λ₊');
  await expect(lectureProgress).toHaveAttribute('aria-valuetext', '第 4 步，共 4 步；讲解进度 75%');
  await expect(page.getByText(/讲解进度切换推理步骤，不代表物理时间/)).toBeVisible();

  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(lectureProgress).toHaveValue('0');
  await expect(stage(page)).toHaveAttribute('data-step', '0');
  await expect(page.getByRole('slider', { name: '声源带符号速度 vₛ' })).toHaveValue('30');
  await expect(page.getByRole('slider', { name: '观察者带符号速度 vₒ' })).toHaveValue('-10');
});

test('390px 窄屏可聚焦舞台并用方向键横向查看，整页无横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  const scrollRegion = page.getByRole('region', { name: /多普勒效应示意图，可横向滚动查看/ });
  const dimensions = await scrollRegion.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await scrollRegion.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => scrollRegion.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});
