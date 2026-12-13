import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-hookes-law';
const title = '弹簧弹力与伸长量：胡克定律';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('hookes-law-readout');

async function setRangeFromMin(locator: import('@playwright/test').Locator, steps: number) {
  await locator.focus();
  await locator.press('Home');
  for (let index = 0; index < steps; index += 1) await locator.press('ArrowRight');
}

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页显示 112 条知识点、初中物理 44 项并可进入胡克定律草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-hookes-law$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('年级与教材待核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
});

test('正负位移、劲度系数与零位移会联动恢复力和箭头方向', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('End');
  await expect(readout(page)).toContainText('40 N/m');
  await expect(readout(page)).toContainText('+0.050 m');
  await expect(readout(page)).toContainText('−2.0 N · 向左');
  let forceArrow = page.getByTestId('hookes-law-force-arrow');
  expect(Number(await forceArrow.getAttribute('x2'))).toBeLessThan(Number(await forceArrow.getAttribute('x1')));
  await expect(page.getByTestId('hookes-law-graph-line')).toBeVisible();

  await setRangeFromMin(page.locator('#parameter-springConstantNPerM'), 5);
  await setRangeFromMin(page.locator('#parameter-displacementM'), 5);
  await expect(readout(page)).toContainText('+3.0 N · 向右');
  forceArrow = page.getByTestId('hookes-law-force-arrow');
  expect(Number(await forceArrow.getAttribute('x2'))).toBeGreaterThan(Number(await forceArrow.getAttribute('x1')));

  await setRangeFromMin(page.locator('#parameter-displacementM'), 10);
  await expect(readout(page)).toContainText('0.0 N · 为零');
  await expect(page.getByTestId('hookes-law-force-arrow')).toHaveCount(0);
  await expect(page.getByTestId('hookes-law-equation')).toContainText('Fₛ = −kx');
});

test('三道练习和 320px 窄屏可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['-1.2', '2', '-0.05'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-hookes-law$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);
});
