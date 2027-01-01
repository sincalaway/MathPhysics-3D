import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-simple-likelihood';
const title = '简单可能性：必然、可能与不可能';

test('首页可进入简单可能性草稿并显示更新后的总数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-simple-likelihood$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('固定四格转盘支持三类事件切换和顺序讲解', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await expect(page.getByRole('img', { name: /四格颜色转盘.*红色.*蓝色.*黄色.*绿色.*转到红色.*可能/ })).toBeVisible();
  await expect(page.getByTestId('simple-likelihood-sector')).toHaveCount(4);
  await expect(page.getByTestId('simple-likelihood-classification')).toHaveText('可能');
  await expect(page.getByTestId('simple-likelihood-explanation')).toContainText('不是必然');
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(page.getByTestId('simple-likelihood-stage')).toContainText('第 1 步');
  await progress.press('End');
  await expect(page.getByTestId('simple-likelihood-stage')).toContainText('第 4 步');
  await page.getByRole('button', { name: '转到紫色' }).click();
  await expect(page.getByTestId('simple-likelihood-classification')).toHaveText('不可能');
  await page.getByRole('button', { name: '转到任意颜色' }).click();
  await expect(page.getByTestId('simple-likelihood-classification')).toHaveText('必然');
});

test('320px窄屏可完成三道分类练习并保持无横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const readableText = [
    page.getByTestId('simple-likelihood-stage'),
    page.getByTestId('simple-likelihood-readout').locator('strong').first(),
    page.getByTestId('simple-likelihood-explanation'),
  ];
  for (const text of readableText) {
    await expect(text).toBeVisible();
    expect(Number.parseFloat(await text.evaluate((element) => getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(14);
  }
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['可能', '不可能', '必然'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
