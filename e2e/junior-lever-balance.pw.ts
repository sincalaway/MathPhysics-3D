import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-lever-balance';
const title = '杠杆平衡条件与力臂';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('lever-balance-readout');
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('首页显示112 条知识点和初中物理四十四项，可进入杠杆主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-lever-balance$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('默认示例展示两侧力矩相等、净力矩为零且主题仍为草稿', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByText(/力臂 l 是支点到该力作用线的最短垂直距离/)).toBeVisible();
  await expect(parameter(page, 'leftForce')).toHaveValue('20');
  await expect(parameter(page, 'leftArm')).toHaveValue('1.5');
  await expect(parameter(page, 'rightForce')).toHaveValue('30');
  await expect(parameter(page, 'rightArm')).toHaveValue('1');
  await expect(page.getByRole('img', { name: /左侧逆时针力矩 30 牛米.*右侧顺时针力矩 30 牛米.*净力矩 0 N·m，转动平衡/ })).toBeVisible();
  await expect(readout(page)).toContainText('30 N·m');
  await expect(readout(page)).toContainText('0 N·m');
  await expect(readout(page)).toContainText('50 N');

  await parameter(page, 'rightForce').fill('25');
  await expect(page.getByRole('img', { name: /净力矩 \+5 N·m，逆时针转动趋势/ })).toBeVisible();
  await expect(readout(page)).toContainText('+5 N·m');
  await expect(page.getByText(/非平衡时画面只提示转动趋势/)).toBeVisible();
});

test('320px窄屏可键盘横向查看，三道练习正确且刷新保留Hash深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const scrollRegion = page.getByRole('region', { name: '杠杆平衡示意图，可横向滚动查看；聚焦后使用左右方向键' });
  await expect(scrollRegion).toHaveAttribute('tabindex', '0');
  await scrollRegion.focus();
  await scrollRegion.press('ArrowRight');
  expect(await scrollRegion.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByText('03 比较两侧力矩')).toBeVisible();

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['0', '15', '12'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-lever-balance$/);
  await expect(parameter(page, 'leftForce')).toHaveValue('20');
  await expect(parameter(page, 'rightForce')).toHaveValue('30');
});
