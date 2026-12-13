import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const title = '牛顿第一定律：合外力为零与惯性';
const topicPath = '/#/topic/junior-newtons-first-law';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('first-law-readout');
const parameter = (page: import('@playwright/test').Page, label: string) => page.getByRole('slider', { name: label });

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页目录统计 96 条/44 项，牛顿第一定律主题保留草稿标记', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-newtons-first-law$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('合外力为零时速度不变，不平衡情形不虚构后续速度', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(readout(page)).toContainText('0 N · 为零');
  await expect(readout(page)).toContainText('v₀=+2 m/s；保持向右匀速直线运动');
  await expect(page.getByTestId('first-law-force-left')).toHaveAttribute('x2', '274');
  await expect(page.getByTestId('first-law-force-right')).toHaveAttribute('x2', '446');

  await parameter(page, '初速度 v₀').fill('0');
  await expect(readout(page)).toContainText('保持静止');
  await expect(page.getByTestId('first-law-velocity')).toHaveCount(0);

  await parameter(page, '向左的水平力 F_L').fill('0');
  await parameter(page, '向右的水平力 F_R').fill('50');
  await expect(readout(page)).toContainText('+50 N · 不为零');
  await expect(readout(page)).toContainText('后续速度不由本模型计算');
  await expect(page.getByTestId('first-law-status')).toContainText('本页不计算速度变化');
  await expect(page.getByTestId('first-law-force-right')).toHaveAttribute('x2', '500');
  await parameter(page, '动画进度').press('End');
  await expect(page.getByTestId('first-law-step')).toContainText('讲解步骤 4/4');
});

test('320px 窄屏无页面溢出，三道练习可答，刷新恢复主题默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expectNoPageOverflow(page, 320);
  await expect(page.getByText(/惯性不是一种力/)).toBeVisible();
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['保持静止', '向左匀速直线运动', '不需要'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-newtons-first-law$/);
  await expect(parameter(page, '向左的水平力 F_L')).toHaveValue('20');
  await expect(parameter(page, '向右的水平力 F_R')).toHaveValue('20');
  await expect(parameter(page, '初速度 v₀')).toHaveValue('2');
  await expectNoPageOverflow(page, 320);
});
