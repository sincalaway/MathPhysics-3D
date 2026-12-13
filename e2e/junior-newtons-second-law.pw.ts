import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const title = '牛顿第二定律：合力、质量与加速度';
const topicPath = '/#/topic/junior-newtons-second-law';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('second-law-readout');
const parameter = (page: import('@playwright/test').Page, label: string) => page.getByRole('slider', { name: label });

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页目录统计 96 条/44 项，牛顿第二定律主题保留草稿标记', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-newtons-second-law$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('合外力决定加速度方向，固定合力下质量增大使加速度减小', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(readout(page)).toContainText('+10 N');
  await expect(readout(page)).toContainText('2 kg');
  await expect(readout(page)).toContainText('+5 m/s² · 向右');
  await expect(page.getByText('讲解进度')).toBeVisible();
  await expect(page.getByLabel('讲解速度')).toBeVisible();
  await expect(page.getByTestId('second-law-force-left')).toHaveAttribute('x2', '348');
  await expect(page.getByTestId('second-law-force-right')).toHaveAttribute('x2', '384');
  await expect(page.getByTestId('second-law-acceleration')).toHaveAttribute('x2', '410');

  await parameter(page, '质量 m').fill('4');
  await expect(readout(page)).toContainText('+2.5 m/s² · 向右');

  await parameter(page, '向右水平外力 F_R').fill('0');
  await parameter(page, '向左水平外力 F_L').fill('50');
  await parameter(page, '质量 m').fill('5');
  await expect(readout(page)).toContainText('-50 N');
  await expect(readout(page)).toContainText('-10 m/s² · 向左');
  await expect(page.getByTestId('second-law-force-left')).toHaveAttribute('x2', '300');
  await expect(page.getByTestId('second-law-force-right')).toHaveCount(0);
  await expect(page.getByTestId('second-law-acceleration')).toHaveAttribute('x2', '310');

  await parameter(page, '向左水平外力 F_L').fill('0');
  await parameter(page, '向右水平外力 F_R').fill('50');
  await expect(readout(page)).toContainText('+50 N');
  await expect(readout(page)).toContainText('+10 m/s² · 向右');
  await expect(page.getByTestId('second-law-acceleration')).toHaveAttribute('x2', '410');
  await parameter(page, '向右水平外力 F_R').fill('20');
  await parameter(page, '向左水平外力 F_L').fill('20');
  await expect(readout(page)).toContainText('0 m/s² · 无水平加速度');
  await expect(page.getByTestId('second-law-status')).toContainText('物体不一定静止');
  await expect(page.getByTestId('second-law-acceleration')).toHaveCount(0);
  await parameter(page, '动画进度').press('End');
  await expect(page.getByTestId('second-law-step')).toContainText('讲解步骤 4/4');
});

test('320px 窄屏无页面溢出，三道练习可答，刷新恢复主题默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expectNoPageOverflow(page, 320);
  await expect(page.getByText(/只在惯性参考系中讨论/)).toBeVisible();
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['6', '1', '0'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-newtons-second-law$/);
  await expect(parameter(page, '质量 m')).toHaveValue('2');
  await expect(parameter(page, '向右水平外力 F_R')).toHaveValue('20');
  await expect(parameter(page, '向左水平外力 F_L')).toHaveValue('10');
  await expectNoPageOverflow(page, 320);
});
