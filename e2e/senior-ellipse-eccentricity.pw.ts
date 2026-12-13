import { expect, test, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-ellipse-eccentricity';
const stageFor = (page: Page) => page.getByTestId('ellipse-eccentricity-stage');

test('首页计数、椭圆离心率主题、草稿状态与教材来源可见', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '椭圆离心率与扁圆程度', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('link', { name: 'OpenStax College Algebra 2e §8.1 The Ellipse' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'OpenStax Calculus Volume 2 §7.5 Conic Sections' })).toBeVisible();
  await expect(page.getByText(/0≤e<1/).first()).toBeVisible();
});

test('进度将圆变为设定轴比椭圆，正确显示 b/a、c/a 与圆的边界', async ({ page }) => {
  await page.goto(topicUrl);
  const visualization = stageFor(page);
  await expect(visualization).toHaveAttribute('data-axis-ratio', '1.000');
  await expect(visualization).toHaveAttribute('data-eccentricity', '0.000');
  await expect(visualization).toContainText('e=c/a=0.000');

  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(visualization).toHaveAttribute('data-axis-ratio', '0.600');
  await expect(visualization).toHaveAttribute('data-eccentricity', '0.800');
  await expect(visualization).toContainText('e=c/a=0.800');
  await expect(visualization).toContainText('b/a=0.600');

  await page.getByRole('button', { name: '0.4', exact: true }).click();
  await expect(visualization).toHaveAttribute('data-axis-ratio', '0.400');
  await expect(visualization).toHaveAttribute('data-eccentricity', '0.917');
  await page.getByRole('button', { name: '1（圆）' }).click();
  await expect(visualization).toHaveAttribute('data-eccentricity', '0.000');
  await expect(visualization).toContainText('圆：两个焦点重合');
});

test('缩放长半轴不改变相同轴比的离心率，播放暂停、重置和练习可用', async ({ page }) => {
  await page.goto(topicUrl);
  const visualization = stageFor(page);
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(visualization).toHaveAttribute('data-eccentricity', '0.800');
  await page.getByRole('slider', { name: '半长轴 a' }).press('Home');
  await expect(visualization).toHaveAttribute('data-eccentricity', '0.800');
  await expect(visualization).toContainText('a=3，b=1.8，c=2.4');

  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
  await expect(visualization).toHaveAttribute('data-axis-ratio', '1.000');

  await page.getByRole('textbox', { name: '练习答案' }).fill('5/6');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});

test('320px 窄屏页面不横向溢出，离心率舞台可聚焦并由方向键滚动', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const visualization = page.getByRole('region', { name: /椭圆离心率动画.*方向键/ });
  await visualization.focus();
  const dimensions = await visualization.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => visualization.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});
