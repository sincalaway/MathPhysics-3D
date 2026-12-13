import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-movable-pulley';
const title = '动滑轮的省力与距离关系';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const readout = (page: import('@playwright/test').Page) => page.getByTestId('movable-pulley-readout');

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页计数更新为 96 条和初中物理四十四项，可进入动滑轮草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-movable-pulley$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('公式、默认力和功读数、参数联动与理想效率边界一致', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(parameter(page, 'weight')).toHaveValue('40');
  await expect(parameter(page, 'height')).toHaveValue('0.6');
  await expect(readout(page)).toContainText('20 N');
  await expect(readout(page)).toContainText('1.2 m');
  await expect(readout(page)).toContainText('24 J');
  await expect(readout(page)).toContainText('100%');
  await expect(page.getByRole('img', { name: /两段支撑绳张力相等.*拉力 F=20 牛.*绳端需向下拉 1\.2 米/ })).toBeVisible();

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('End');
  await expect(page.getByTestId('movable-pulley-step')).toContainText('讲解步骤 4/4');
  await expect(page.getByTestId('movable-pulley-step')).toContainText('理想无损模型');

  await parameter(page, 'weight').fill('100');
  await parameter(page, 'height').fill('1');
  await expect(readout(page)).toContainText('50 N');
  await expect(readout(page)).toContainText('2 m');
  await expect(readout(page)).toContainText('100 J');
  await expect(readout(page)).toContainText('100%');
});

test('320px 视口、键盘横向查看、三道练习与重置均可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await page.getByRole('heading', { name: title, level: 1 }).waitFor();
  await expectNoPageOverflow(page, 320);
  await expect(page.locator('.physics-caption:not([data-testid="movable-pulley-step"])')).toContainText('实际效率不保证为 100%');
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);

  const diagramRegion = page.getByRole('region', { name: /左右方向键横向查看/ });
  expect(await diagramRegion.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await diagramRegion.evaluate((element) => element.clientWidth));
  await diagramRegion.focus();
  await page.keyboard.press('ArrowRight');
  expect(await diagramRegion.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['40', '0.8', '100'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await parameter(page, 'weight').fill('100');
  await parameter(page, 'height').fill('1');
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(parameter(page, 'weight')).toHaveValue('40');
  await expect(parameter(page, 'height')).toHaveValue('0.6');
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
  await expectNoPageOverflow(page, 320);
});
