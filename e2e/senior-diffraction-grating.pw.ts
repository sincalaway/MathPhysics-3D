import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const topicId = 'senior-diffraction-grating';
const topicUrl = `/#/topic/${topicId}`;
const topicTitle = '衍射光栅：主极大、级次与角分散';
const stage = (page: Page) => page.getByTestId('diffraction-grating-stage');
const readouts = (page: Page) => page.getByTestId('diffraction-grating-readouts');
const angleProgress = (page: Page) => page.getByRole('slider', { name: '观察角扫描进度' });
const parameter = (page: Page, key: string) => page.locator(`#parameter-${key}`);

async function setSlider(locator: Locator, value: string) {
  await locator.evaluate((element, nextValue) => {
    const input = element as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    setter?.call(input, nextValue);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}

test.describe('senior diffraction grating', () => {
  test('首页目录数与默认光栅读数、公式来源正确', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
    await expect(page.locator(`a[href="#/topic/${topicId}"]`).first()).toBeVisible();

    await page.goto(topicUrl);
    await expect(page.getByRole('heading', { name: topicTitle, level: 1 })).toBeVisible();
    await expect(stage(page)).toHaveAttribute('data-lines-per-mm', '500');
    await expect(stage(page)).toHaveAttribute('data-wavelength-nm', '550');
    await expect(stage(page)).toHaveAttribute('data-order-status', 'propagating');
    await expect(stage(page)).toHaveAttribute('data-max-finite-order', '3');
    await expect(readouts(page)).toContainText('2.000 μm');
    await expect(readouts(page)).toContainText('33.367°');
    await expect(readouts(page)).toContainText('0.068604 °/nm');
    await expect(page.getByRole('link', { name: /OpenStax.*Diffraction Gratings/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /UC Davis.*Diffraction Gratings/ })).toBeVisible();
  });

  test('λ=500 nm 时区分 m=4 掠射与 m=5 不传播', async ({ page }) => {
    await page.goto(topicUrl);
    await setSlider(parameter(page, 'wavelengthNm'), '500');
    await setSlider(parameter(page, 'diffractionOrder'), '4');
    await expect(stage(page)).toHaveAttribute('data-order-status', 'grazing');
    await expect(stage(page)).toHaveAttribute('data-selected-angle-deg', '90.00000000');
    await expect(readouts(page)).toContainText('掠射边界 θ=±90°');
    await expect(readouts(page)).toContainText('掠射处不适用');

    await setSlider(parameter(page, 'diffractionOrder'), '5');
    await expect(stage(page)).toHaveAttribute('data-order-status', 'non-propagating');
    await expect(readouts(page)).toContainText('不传播，|mλ/d|>1');
    await expect(readouts(page)).toContainText('该级次不传播');
  });

  test('观察角扫描只表示角度，进度和无障碍读数随滑块更新', async ({ page }) => {
    await page.goto(topicUrl);
    const progress = angleProgress(page);
    await expect(page.getByRole('button', { name: '开始观察角扫描' })).toBeVisible();
    await expect(page.getByLabel('角度扫描速度')).toBeVisible();
    await setSlider(progress, '0.5');
    await expect(stage(page)).toHaveAttribute('data-scan-angle-deg', '0.000000');
    await expect(readouts(page)).toContainText('0.00°');
    await expect(progress).toHaveAttribute('aria-valuetext', /观察角 0\.00°；扫描进度 50%；不是时间/);
    await expect(stage(page).getByRole('img')).toHaveAttribute('aria-label', /法向入射.*扫描角 0\.00 度/);
  });

  test('增加受照狭缝数使峰形变窄但不移动选定主极大', async ({ page }) => {
    await page.goto(topicUrl);
    const selectedAngle = await stage(page).getAttribute('data-selected-angle-deg');
    const originalCurve = await page.getByTestId('diffraction-grating-intensity-curve').getAttribute('d');
    const originalIntensity = await stage(page).getAttribute('data-scan-intensity');

    await setSlider(parameter(page, 'slitCount'), '32');
    await expect(stage(page)).toHaveAttribute('data-slit-count', '32');
    await expect(stage(page)).toHaveAttribute('data-selected-angle-deg', selectedAngle ?? '');
    await expect(page.getByTestId('diffraction-grating-intensity-curve')).not.toHaveAttribute('d', originalCurve ?? '');
    await expect(stage(page)).not.toHaveAttribute('data-scan-intensity', originalIntensity ?? '');
    await expect(page.getByRole('slider', { name: '受照狭缝数 N' })).toHaveValue('32');
  });

  test('三道主极大、有限屏级次和狭缝数练习可提交', async ({ page }) => {
    await page.goto(topicUrl);
    const questions = page.locator('.practice-question');
    const answers = page.getByRole('textbox', { name: '练习答案' });
    await expect(questions).toHaveCount(3);
    for (const [index, answer] of ['33.4', '3', '主极大角位置不变，峰变窄'].entries()) {
      await answers.nth(index).fill(answer);
      await questions.nth(index).getByRole('button', { name: '检查答案' }).click();
      await expect(questions.nth(index).locator('.practice-feedback')).toContainText('答对了');
    }
  });

  test('320/390px 窄屏无页面横向溢出，舞台和参数控件仍可访问', async ({ page }) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(topicUrl);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `页面宽度 ${width}`).toBeLessThanOrEqual(width);
      await expect(stage(page)).toBeVisible();
      await expect(stage(page).getByRole('img', { name: /法向入射理想透射光栅/ })).toBeVisible();
      await expect(angleProgress(page)).toBeVisible();
      await expect(page.getByRole('slider', { name: '光栅线密度 g' })).toBeVisible();
      await expect(page.getByRole('slider', { name: '真空波长 λ' })).toBeVisible();
      await expect(page.getByRole('slider', { name: '受照狭缝数 N' })).toBeVisible();
    }
  });
});
