import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/cuboid-volume';
const title = '长方体与正方体的体积';

const parameter = (page: import('@playwright/test').Page, key: string) =>
  page.locator(`#parameter-${key}`);

const readout = (page: import('@playwright/test').Page) =>
  page.getByTestId('cuboid-volume-readout');

test('首页计数更新，并可从小学数学目录进入长方体体积主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await expect(page.locator('.scope-note')).toContainText('0 条工程演示');
  const topicLink = page.locator('#primary-catalog').getByRole('link', { name: title });
  await expect(topicLink).toBeVisible();
  await topicLink.click();

  await expect(page).toHaveURL(/#\/topic\/cuboid-volume$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('长方体体积公式、单位和交互读数随尺寸与动画进度更新', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);

  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByText(/具体年级、教材版本及单元顺序尚未核对/)).toBeVisible();

  const length = parameter(page, 'length');
  const width = parameter(page, 'width');
  const height = parameter(page, 'height');
  const progress = page.getByRole('slider', { name: '动画进度' });
  await expect(length).toHaveValue('4');
  await expect(width).toHaveValue('3');
  await expect(height).toHaveValue('2');
  await expect(length).toHaveAttribute('min', '1');
  await expect(length).toHaveAttribute('max', '6');
  await expect(height).toHaveAttribute('step', '0.5');
  await expect(page.getByRole('group', { name: '可交互的长方体三维模型' })).toBeVisible();
  await expect(readout(page)).toContainText('长方体 · 底面积 12 cm²');
  await expect(readout(page)).toContainText('已累积高度 · 0.0 / 2.0 cm');
  await expect(readout(page)).toContainText('V(t) = 0 cm³');
  await expect(readout(page)).toContainText('目标体积 V=l×w×h = 24 cm³');

  await progress.press('End');
  await expect(readout(page)).toContainText('已累积高度 · 2.0 / 2.0 cm');
  await expect(readout(page)).toContainText('V(t) = 24 cm³');

  await length.fill('6');
  await width.fill('2');
  await height.fill('1.5');
  await expect(readout(page)).toContainText('底面积 12 cm²');
  await expect(readout(page)).toContainText('V(t) = 18 cm³');
  await expect(readout(page)).toContainText('目标体积 V=l×w×h = 18 cm³');

  await length.fill('3');
  await width.fill('3');
  await height.fill('3');
  await expect(page.getByTestId('cuboid-solid-name')).toContainText('正方体');
  await expect(page.getByTestId('cube-volume-special-case')).toContainText('V=a³=27 cm³');
  await expect(readout(page)).toContainText('V(t) = 27 cm³');
});

test('320px 窄屏可答完三道练习，刷新 Hash 深链后恢复草稿与默认尺寸', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['24', '27', '18'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/cuboid-volume$/);
  await expect(parameter(page, 'length')).toHaveValue('4');
  await expect(parameter(page, 'width')).toHaveValue('3');
  await expect(parameter(page, 'height')).toHaveValue('2');
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
