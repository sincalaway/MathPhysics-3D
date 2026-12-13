import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-archimedes-buoyancy';
const title = '浮力与阿基米德原理';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('buoyancy-readout');
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const progress = (page: import('@playwright/test').Page) => page.getByRole('slider', { name: '动画进度' });

test('首页显示 112 条知识点，初中物理四十四项中可进入浮力主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await expect(page.getByRole('link', { name: title }).first()).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-archimedes-buoyancy$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('详情默认保留草稿，进度和密度/体积参数实时更新排液量与浮力', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(parameter(page, 'fluidDensity')).toHaveValue('1000');
  await expect(parameter(page, 'objectVolumeLiters')).toHaveValue('2');

  await progress(page).press('End');
  await expect(page.getByRole('img', { name: /浸入 100%，排开液体体积 2\.00 升，浮力 19\.60 牛，排开液体重量 19\.60 牛/ })).toBeVisible();
  await expect(readout(page)).toContainText('2.00 L');
  await expect(readout(page)).toContainText('2.00 kg');
  await expect(readout(page)).toContainText('19.60 N');

  await parameter(page, 'fluidDensity').fill('800');
  await parameter(page, 'objectVolumeLiters').fill('2.5');
  await expect(readout(page)).toContainText('2.50 L');
  await expect(readout(page)).toContainText('2.00 kg');
  await expect(readout(page)).toContainText('19.60 N');
});

test('320px 窄屏显示模型边界，三道练习可提交且 Hash 深链刷新正常', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  await expect(page.getByText(/不判断上浮\/下沉或悬浮平衡/)).toBeVisible();
  await progress(page).press('End');
  await expect(readout(page)).toContainText('19.60 N');

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  await answers.nth(0).fill('0');
  await page.getByRole('button', { name: '检查答案' }).nth(0).click();
  await expect(page.getByText('再想一想')).toBeVisible();
  for (const [index, answer] of ['29.4', '19.6', '5.88'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-archimedes-buoyancy$/);
  await expect(parameter(page, 'fluidDensity')).toHaveValue('1000');
  await expect(parameter(page, 'objectVolumeLiters')).toHaveValue('2');
});
