import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-map-scale';
const title = '比例尺：地图距离与实际距离';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('比例尺主题可从目录打开，比例含义、单位换算和动画读数随参数更新', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-map-scale$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('img', { name: /比例尺 1:50,000；图上直线距离 3 cm.*1.5 km/ })).toBeVisible();

  const formula = page.getByRole('complementary').getByRole('math').first();
  await expect(formula).toHaveAttribute('aria-busy', 'false');
  await expect(formula.locator('.katex-error')).toHaveCount(0);
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(page.getByTestId('map-scale-stage')).toContainText('第 1 步');
  await expect(page.getByTestId('map-scale-step-ratio')).toHaveAttribute('data-visible', 'false');
  await progress.press('End');
  await expect(page.getByTestId('map-scale-step-result')).toContainText('1.5 km');

  await parameter(page, 'mapDistanceCm').fill('2.5');
  await expect(page.getByTestId('map-scale-map-distance')).toHaveText('2.5 cm');
  await expect(page.getByTestId('map-scale-ground-distance')).toHaveText('1.25 km');
  await parameter(page, 'denominator').fill('100000');
  await expect(page.getByTestId('map-scale-ratio')).toHaveText('比例尺 1:100,000');
  await expect(page.getByTestId('map-scale-ground-distance')).toHaveText('2.5 km');
  await expect(page.getByTestId('map-scale-calculation')).toHaveText('2.5 × 100,000 = 250,000 cm');
});

test('320px 窄屏可提交三道比例尺练习，刷新深链后恢复默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['500', '2', '150'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await parameter(page, 'mapDistanceCm').fill('5');
  await parameter(page, 'denominator').fill('80000');
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-map-scale$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(parameter(page, 'mapDistanceCm')).toHaveValue('3');
  await expect(parameter(page, 'denominator')).toHaveValue('50000');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
