import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-simple-bar-chart';
const title = '简单条形统计图：分类数据的数量比较';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const bars = (page: import('@playwright/test').Page) => page.getByTestId('simple-bar-chart-bar');

test('首页计数更新，并可进入单条形图草稿主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-simple-bar-chart$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('条形图展示公式、零基线、统一刻度、参数端点与动画控制', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);

  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.katex-mathml math').first()).toContainText('≥');
  await expect(page.getByText(/具体年级、教材版本及统计图条目的课程对应关系尚未核验/)).toBeVisible();
  const chart = page.getByRole('img', { name: /横轴为水果类别.*苹果 6 个、香蕉 4 个、橙子 8 个、梨 2 个/ });
  await expect(chart).toBeVisible();
  await expect(bars(page)).toHaveCount(4);
  await expect(page.getByTestId('simple-bar-chart-readout')).toContainText('苹果6 个');

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(page.getByTestId('simple-bar-chart-stage')).toContainText('第 1 步');
  await progress.press('End');
  await expect(page.getByTestId('simple-bar-chart-stage')).toContainText('第 4 步');
  await expect(page.getByTestId('simple-bar-chart-progress')).toContainText('数量最多：橙子，8 个');
  await expect(bars(page).evaluateAll((elements) => elements.map((element) => element.getAttribute('data-rendered-value')))).resolves.toEqual(['6', '4', '8', '2']);

  const apple = parameter(page, 'appleCount');
  await apple.focus();
  await page.keyboard.press('End');
  await expect(apple).toHaveValue('20');
  await expect(page.getByRole('img', { name: /苹果 20 个/ })).toBeVisible();
  await expect(page.getByTestId('simple-bar-chart-readout')).toContainText('苹果20 个');

  const pear = parameter(page, 'pearCount');
  await pear.focus();
  await page.keyboard.press('Home');
  await expect(pear).toHaveValue('0');
  await expect(bars(page).nth(3)).toHaveAttribute('data-value', '0');
  await expect(page.getByTestId('simple-bar-chart-readout')).toContainText('梨0 个');

  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(apple).toHaveValue('6');
  await expect(pear).toHaveValue('2');
});

test('320px 窄屏无页面横向溢出，可完成三道练习并刷新 Hash 深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['8', '橙子', '6'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-simple-bar-chart$/);
  await expect(parameter(page, 'orangeCount')).toHaveValue('8');
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
