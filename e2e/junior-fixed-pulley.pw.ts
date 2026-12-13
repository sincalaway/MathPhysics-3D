import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-fixed-pulley';
const title = '定滑轮改变用力方向：力与距离关系';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const readout = (page: import('@playwright/test').Page) => page.getByTestId('fixed-pulley-readout');

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页显示 112 条知识点和 44 项初中物理，可进入定滑轮草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-fixed-pulley$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认模型显示定滑轮不省力、等量反向位移及相等的理想功', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(parameter(page, 'mass')).toHaveValue('5');
  await expect(parameter(page, 'height')).toHaveValue('0.5');
  await expect(readout(page)).toContainText('49 N');
  await expect(readout(page)).toContainText('0.5 m');
  await expect(readout(page)).toContainText('24.5 J');
  await expect(readout(page)).toContainText('1 / 100%');
  await expect(page.getByLabel('讲解速度')).toHaveValue('1');
  await expect(page.getByText('讲解进度')).toBeVisible();
  await expect(page.getByRole('img', { name: /固定滑轮将向下的施力方向改为负载向上运动，但不省力.*绳端向下移动 0.5 米/ })).toBeVisible();
  await expect(page.getByText(/定滑轮只改变施力方向，不省力也不省距离/)).toBeVisible();

  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('fixed-pulley-step')).toContainText('讲解步骤 4/4');
  await expect(page.getByTestId('fixed-pulley-step')).toContainText('100% 只属于理想模型');

  await parameter(page, 'mass').fill('10');
  await parameter(page, 'height').fill('1');
  await expect(readout(page)).toContainText('98 N');
  await expect(readout(page)).toContainText('1 m');
  await expect(readout(page)).toContainText('98 J');
  await expect(readout(page)).toContainText('1 / 100%');
});

test('320px 窄屏无页面溢出，键盘横向查看、三道练习和 Hash 刷新可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expectNoPageOverflow(page, 320);
  await expect(page.getByText(/实际效率不保证为 100%/)).toBeVisible();
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);

  const diagramRegion = page.getByRole('region', { name: /定滑轮图形.*左右方向键横向查看/ });
  expect(await diagramRegion.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await diagramRegion.evaluate((element) => element.clientWidth));
  await diagramRegion.focus();
  await page.keyboard.press('ArrowRight');
  expect(await diagramRegion.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['29.4', '0.4', '19.6'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-fixed-pulley$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(parameter(page, 'mass')).toHaveValue('5');
  await expect(parameter(page, 'height')).toHaveValue('0.5');
  await expectNoPageOverflow(page, 320);
});
