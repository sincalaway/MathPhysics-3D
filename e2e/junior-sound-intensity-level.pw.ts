import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-sound-intensity-level';
const title = '声音强度与分贝：距离平方反比';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('sound-intensity-readouts');

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页计数为 96 条和初中物理 44 项，可进入声强草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-sound-intensity-level$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('年级与教材待核')).toBeVisible();
});

test('球面扩散使距离加倍时声强变为四分之一且声强级约降 6 dB', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(readout(page)).toContainText('1.00 m');
  await expect(readout(page)).toContainText('1.00 × 10⁻⁶ W/m²');
  await expect(readout(page)).toContainText('60.00 dB');
  await expect(page.getByText('I = P / (4πr²)　　β = 10 log₁₀(I/I₀)')).toBeVisible();
  await expect(page.locator('.timeline-control')).toContainText('讲解进度');
  await expect(page.locator('svg.sound-intensity-svg')).toHaveAttribute('aria-label', expect.stringContaining('不是主观响度'));

  await page.locator('#parameter-distanceM').focus();
  await page.locator('#parameter-distanceM').press('ArrowRight');
  await expect(readout(page)).toContainText('1.50 m');
  await page.locator('#parameter-distanceM').press('ArrowRight');
  await expect(readout(page)).toContainText('2.00 m');
  await expect(readout(page)).toContainText('2.50 × 10⁻⁷ W/m²');
  await expect(readout(page)).toContainText('53.98 dB');

  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('sound-intensity-lesson-step')).toContainText('第 4 步');
});

test('三道声强与分贝练习、320px 窄屏和 Hash 深链刷新可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['53.98', '3.01', '40'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-sound-intensity-level$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expectNoPageOverflow(page, 320);
});
