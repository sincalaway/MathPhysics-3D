import { expect, test, type Locator } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const topicId = 'senior-compton-scattering';
const url = `/#/topic/${topicId}`;
const stage = (page: import('@playwright/test').Page) => page.getByTestId('compton-scattering-stage');

async function setSlider(locator: Locator, value: string) {
  await locator.evaluate((element, nextValue) => {
    const input = element as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    setter?.call(input, nextValue);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}

test('康普顿散射专题在课程索引呈现，默认波长、能量读数和边界假设正确', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
  await expect(page.locator(`a[href="#/topic/${topicId}"]`).last()).toBeVisible();

  await page.goto(url);
  await expect(page.getByRole('heading', { name: '康普顿散射：光子波长位移与电子反冲', level: 1 })).toBeVisible();
  await expect(page.getByText('OpenStax《University Physics Volume 3》§6.3 The Compton Effect')).toBeVisible();
  await expect(stage(page)).toHaveAttribute('data-wavelength-shift-pm', '2.4263102354');
  await expect(stage(page)).toHaveAttribute('data-scattered-wavelength-pm', '73.4263102354');
  await expect(stage(page)).toHaveAttribute('data-electron-kinetic-energy-ev', '577.03561003');
  await expect(page.getByTestId('compton-readouts')).toContainText('17.4626 / 16.8855 keV');
  await expect(page.getByTestId('compton-readouts')).toContainText('577.036 eV');
  await expect(page.getByRole('img', { name: /初始静止自由电子的康普顿散射示意/ })).toBeVisible();
  await expect(page.getByText(/假设电子初始静止/)).toBeVisible();
});

test('改变波长和散射角后公式响应一致，覆盖前向与背散射边界', async ({ page }) => {
  await page.goto(url);
  const wavelength = page.locator('#parameter-incidentWavelengthPm');
  const angle = page.locator('#parameter-scatteringAngleDeg');
  await setSlider(wavelength, '80');
  await setSlider(angle, '0');
  await expect(stage(page)).toHaveAttribute('data-incident-wavelength-pm', '80.00000000');
  await expect(stage(page)).toHaveAttribute('data-wavelength-shift-pm', '0.0000000000');
  await expect(stage(page)).toHaveAttribute('data-electron-kinetic-energy-ev', '0.00000000');
  await expect(stage(page)).toHaveAttribute('data-electron-recoil-momentum-kev-c', '0.0000000000');
  await setSlider(page.getByRole('slider', { name: '动画进度' }), '0.5');
  await expect(page.getByText('θ=0°：无波长位移与电子反冲')).toBeVisible();
  await setSlider(page.getByRole('slider', { name: '动画进度' }), '0.75');
  await expect(page.getByTestId('compton-explanation')).toContainText('无反冲，方向未定义');
  await expect(page.getByTestId('compton-readouts')).toContainText('未定义');

  await setSlider(angle, '180');
  await expect(stage(page)).toHaveAttribute('data-wavelength-shift-pm', '4.8526204708');
  await expect(stage(page)).toHaveAttribute('data-electron-recoil-angle-deg', '0.00000000');
  await expect(page.getByTestId('compton-readouts')).toContainText('4.8526 pm');
  await expect(page.getByTestId('compton-recoil-electron')).toBeVisible();
  await expect(page.getByTestId('compton-explanation')).toContainText('电子沿 +x 方向反冲');
});

test('讲解进度依次显示散射光子、电子反冲和动量分量而不冒充真实碰撞时间', async ({ page }) => {
  await page.goto(url);
  const lectureProgress = page.getByRole('slider', { name: '动画进度' });
  await setSlider(lectureProgress, '0.25');
  await expect(stage(page)).toHaveAttribute('data-step', '1');
  await expect(page.getByTestId('compton-scattered-photon')).toBeVisible();
  await expect(page.getByTestId('compton-explanation')).toContainText('光子散射角');

  await setSlider(lectureProgress, '0.5');
  await expect(stage(page)).toHaveAttribute('data-step', '2');
  await expect(page.getByTestId('compton-recoil-electron')).toBeVisible();
  await expect(page.getByTestId('compton-explanation')).toContainText('电子反冲动能');

  await setSlider(lectureProgress, '0.75');
  await expect(stage(page)).toHaveAttribute('data-step', '3');
  await expect(page.getByTestId('compton-momentum-components')).toBeVisible();
  await expect(page.getByText(/讲解进度只切换说明，不代表真实时间/)).toBeVisible();
});

test('390px 窄屏可聚焦舞台并横向查看矢量，页面本身不横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  const scrollRegion = page.getByRole('region', { name: /康普顿散射示意图，可横向滚动查看/ });
  const dimensions = await scrollRegion.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await scrollRegion.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => scrollRegion.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});

test('三道康普顿计算练习可交互核对', async ({ page }) => {
  await page.goto(url);
  const answers = ['2.42631 pm；73.42631 pm', '577.036 eV', '4.85262 pm'];
  for (const [index, answer] of answers.entries()) {
    await page.locator(`#answer-${topicId}-${index + 1}`).fill(answer);
    await page.locator('.practice-submit').nth(index).click();
    await expect(page.getByText('答对了')).toHaveCount(index + 1);
  }
});
