import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-mechanical-efficiency';
const title = '斜面提升中的机械效率';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const readout = (page: import('@playwright/test').Page) => page.getByTestId('mechanical-efficiency-readout');

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页计数更新为 96 条和初中物理四十四项，可进入斜面机械效率草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-mechanical-efficiency$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('公式、默认能量账目、参数联动与理想 100% 边界一致', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByText('讲解进度', { exact: true })).toBeVisible();
  await expect(page.getByText('讲解速度', { exact: true })).toBeVisible();
  await expect(page.getByText('时间进度', { exact: true })).toHaveCount(0);
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(parameter(page, 'weight')).toHaveValue('30');
  await expect(parameter(page, 'height')).toHaveValue('2');
  await expect(parameter(page, 'slopeLength')).toHaveValue('5');
  await expect(parameter(page, 'resistance')).toHaveValue('5');
  await expect(readout(page)).toContainText('17 N');
  await expect(readout(page)).toContainText('85 J');
  await expect(readout(page)).toContainText('60 J');
  await expect(readout(page)).toContainText('25 J');
  await expect(readout(page)).toContainText('70.59%');
  await expect(page.getByRole('img', { name: /s=5 米.*R=5 牛.*输入功 85 焦耳/ })).toBeVisible();

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('End');
  await expect(page.getByTestId('mechanical-efficiency-step')).toContainText('讲解步骤 4/4');
  await expect(page.getByTestId('mechanical-efficiency-step')).toContainText('理想无损边界');

  await parameter(page, 'resistance').fill('0');
  await expect(readout(page)).toContainText('100%');
  await expect(readout(page)).toContainText('0 J');
  await expect(page.getByRole('img', { name: /效率 100%/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /理想无损边界/ })).toBeVisible();

  await parameter(page, 'height').fill('4');
  await parameter(page, 'resistance').fill('10');
  await expect(readout(page)).toContainText('34 N');
  await expect(readout(page)).toContainText('170 J');
  await expect(readout(page)).toContainText('120 J');
  await expect(readout(page)).toContainText('70.59%');
});

test('320px 视口、三道练习、讲解进度与重置参数均可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await page.getByRole('heading', { name: title, level: 1 }).waitFor();
  await expectNoPageOverflow(page, 320);
  await expect(page.getByText(/只讨论负载沿直斜面向上匀速移动/)).toBeVisible();
  await expect(page.locator('.physics-caption:not([data-testid])')).toContainText('损耗读数不分解为热');
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['80', '100', '66.67'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await parameter(page, 'weight').fill('50');
  await parameter(page, 'height').fill('4');
  await parameter(page, 'slopeLength').fill('5');
  await parameter(page, 'resistance').fill('10');
  await expect(readout(page)).toContainText('200 J');
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(parameter(page, 'weight')).toHaveValue('30');
  await expect(parameter(page, 'height')).toHaveValue('2');
  await expect(parameter(page, 'slopeLength')).toHaveValue('5');
  await expect(parameter(page, 'resistance')).toHaveValue('5');
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
  await expectNoPageOverflow(page, 320);
});
