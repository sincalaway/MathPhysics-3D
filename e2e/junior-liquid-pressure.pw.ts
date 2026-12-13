import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-liquid-pressure';
const title = '液体内部压强与深度关系';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('liquid-pressure-readout');
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const progress = (page: import('@playwright/test').Page) => page.getByRole('slider', { name: '动画进度' });

test('首页显示 112 条知识点，初中物理四十四项中可进入液体压强主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-liquid-pressure$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('详情保持草稿，液柱压强公式、同深度关系和参数读数联动正确', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByText(/液面处外部压强.*不可把两式混为一谈/)).toBeVisible();
  await expect(page.getByText(/同一水平深度的压强相同/)).toBeVisible();
  await expect(parameter(page, 'liquidDensity')).toHaveValue('1000');
  await expect(parameter(page, 'depth')).toHaveValue('5');

  await progress(page).press('End');
  await expect(page.getByRole('img', { name: /当前深度 5\.00 米，液柱压强增量 49000 帕/ })).toBeVisible();
  await expect(readout(page)).toContainText('5.00 m');
  await expect(readout(page)).toContainText('49,000 Pa');

  await parameter(page, 'liquidDensity').fill('1200');
  await expect(readout(page)).toContainText('58,800 Pa');
  await parameter(page, 'depth').fill('2');
  await expect(readout(page)).toContainText('23,520 Pa');
  await expect(page.getByRole('img', { name: /液体压强示意.*同一深度压强相同/ })).toBeVisible();
});

test('320px 窄屏下保留模型边界，三道压强练习与 Hash 深链刷新正常', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  await expect(page.getByText(/液体静止、密度均匀/)).toBeVisible();
  await progress(page).press('End');
  await expect(readout(page)).toContainText('49,000 Pa');

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  await answers.nth(0).fill('0');
  await page.getByRole('button', { name: '检查答案' }).nth(0).click();
  await expect(page.getByText('再想一想')).toBeVisible();
  for (const [index, answer] of ['39200', '23520', '29400'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-liquid-pressure$/);
  await expect(parameter(page, 'liquidDensity')).toHaveValue('1000');
  await expect(parameter(page, 'depth')).toHaveValue('5');
});
