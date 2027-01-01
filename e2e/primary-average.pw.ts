import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-average-meaning';
const title = '平均数的意义与求平均数';

const parameter = (page: import('@playwright/test').Page, key: string) =>
  page.locator(`#parameter-${key}`);

const bars = (page: import('@playwright/test').Page) =>
  page.getByTestId('average-bar');

test('首页计数更新，并可进入平均数草稿主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-average-meaning$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('公式、四份公平分配、参数变化和动画控制同步更新', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);

  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByText(/具体平均数条目的年级、教材版本和单元映射尚未核验/)).toBeVisible();
  await expect(page.getByRole('img', { name: /数据 2、4、6、8 分；总数 20 分；平均数 5 分/ })).toBeVisible();
  await expect(bars(page)).toHaveCount(4);

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('End');
  await expect(page.getByTestId('average-stage')).toContainText('完成');
  await expect(page.getByTestId('average-readout')).toContainText('20 ÷ 4 = 5');
  await expect(bars(page).evaluateAll((elements) => elements.map((element) => element.getAttribute('data-current-value')))).resolves.toEqual(['5', '5', '5', '5']);

  const lastParameter = parameter(page, 'value4');
  await lastParameter.focus();
  for (let step = 0; step < 4; step += 1) await lastParameter.press('ArrowRight');
  await expect(page.getByRole('img', { name: /数据 2、4、6、12 分；总数 24 分；平均数 6 分/ })).toBeVisible();
  await expect(page.getByTestId('average-readout')).toContainText('24 ÷ 4 = 6');

  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画' }).click();
  await expect(progress).toHaveValue('0');
});

test('320px 窄屏可完成三道练习，刷新 Hash 深链后保留草稿和默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['5', '6', '7.5'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-average-meaning$/);
  await expect(parameter(page, 'value1')).toHaveValue('2');
  await expect(parameter(page, 'value4')).toHaveValue('8');
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
