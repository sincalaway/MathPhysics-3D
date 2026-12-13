import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-spring-elastic-potential-energy';
const title = '弹簧的弹性势能与形变量';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('spring-elastic-energy-readout');

async function setRangeFromMin(locator: import('@playwright/test').Locator, steps: number) {
  await locator.focus();
  await locator.press('Home');
  for (let index = 0; index < steps; index += 1) await locator.press('ArrowRight');
}

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页计数为 96 条和初中物理 44 项，能进入弹性势能草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-spring-elastic-potential-energy$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('年级与教材待核')).toBeVisible();
});

test('势能对压缩与伸长对称，外力功和弹簧力功符号相反', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(readout(page)).toContainText('0.050 J');
  await expect(readout(page)).toContainText('+0.050 J');
  await expect(readout(page)).toContainText('−0.050 J');
  await expect(page.getByTestId('spring-energy-curve')).toBeVisible();

  await setRangeFromMin(page.locator('#parameter-displacementM'), 5);
  await expect(page.locator('svg.spring-elastic-energy-visual')).toHaveAttribute('aria-label', expect.stringContaining('当前形变量 −0.050 米'));
  await expect(readout(page)).toContainText('0.050 J');
  const restoringForce = page.getByTestId('spring-energy-force-arrow');
  expect(Number(await restoringForce.getAttribute('x2'))).toBeGreaterThan(Number(await restoringForce.getAttribute('x1')));

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  for (let index = 0; index < 50; index += 1) await progress.press('ArrowRight');
  await expect(page.locator('svg.spring-elastic-energy-visual')).toHaveAttribute('aria-label', expect.stringContaining('当前形变量 −0.025 米'));
  await expect(readout(page)).toContainText('0.013 J');
});

test('三道练习、势能零点与 320px 窄屏可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['0.05', '0.04', '0.05'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-spring-elastic-potential-energy$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);
});
