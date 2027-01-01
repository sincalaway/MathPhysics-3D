import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-simple-line-chart';
const title = '简单折线统计图：按时间观察变化';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const segments = (page: import('@playwright/test').Page) => page.getByTestId('simple-line-chart-segment');

test('首页计数更新，并可进入按时间观察变化的折线图草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-simple-line-chart$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('折线图按时间顺序画点连线，参数更新读数和统一刻度', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);

  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByText(/具体年级、教材版本和条目映射仍待核验/)).toBeVisible();
  const chart = page.getByRole('img', { name: /横轴按周一至周五的日期顺序排列.*纵轴为气温，范围 0 到 30 摄氏度.*周一 12 摄氏度.*周五 20 摄氏度/ });
  await expect(chart).toBeVisible();
  await expect(page.getByTestId('simple-line-chart-readout')).toContainText('周四22°C');

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(page.getByTestId('simple-line-chart-stage')).toContainText('第 1 步');
  await progress.press('End');
  await expect(page.getByTestId('simple-line-chart-stage')).toContainText('第 5 步');
  await expect(segments(page)).toHaveCount(4);
  await expect(page.getByTestId('simple-line-chart-progress')).toContainText('最高气温：周四，22°C');
  await expect(page.getByTestId('simple-line-chart-progress')).toContainText('首末变化：+8°C');
  await expect(page.getByText(/不表示中间每一刻都实际测量/)).toBeVisible();

  const monday = parameter(page, 'mondayValue');
  await monday.focus();
  await page.keyboard.press('Home');
  await expect(monday).toHaveValue('0');
  await expect(page.getByRole('img', { name: /周一 0 摄氏度/ })).toBeVisible();
  const friday = parameter(page, 'fridayValue');
  await friday.focus();
  await page.keyboard.press('End');
  await expect(friday).toHaveValue('30');
  await expect(page.getByTestId('simple-line-chart-progress')).toContainText('首末变化：+30°C');

  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(monday).toHaveValue('12');
  await expect(friday).toHaveValue('20');
});

test('320px 窄屏无页面级横向溢出，可提交三道练习并刷新 Hash 深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['22', '8', '8'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-simple-line-chart$/);
  await expect(parameter(page, 'thursdayValue')).toHaveValue('22');
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
