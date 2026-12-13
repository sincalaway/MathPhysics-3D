import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-atmospheric-pressure';
const title = '大气压与托里拆利水银气压计';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('atmospheric-pressure-readout');
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页显示 112 条知识点和 44 项初中物理，可进入大气压草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-atmospheric-pressure$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认值、绝对压强公式和标准气压下的汞柱/水柱读数正确', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(page.getByText(/测得的是大气绝对压强；不能把.*表压/)).toBeVisible();
  await expect(parameter(page, 'atmosphericPressureKPa')).toHaveValue('101.325');
  await expect(parameter(page, 'atmosphericPressureKPa')).toHaveAttribute('step', '0.001');
  await expect(page.getByText('101.325 kPa', { exact: true })).toHaveCount(2);
  await expect(readout(page)).toContainText('101.325 kPa');
  await expect(readout(page)).toContainText('759.47 mm');
  await expect(readout(page)).toContainText('0.75947 m');
  await expect(readout(page)).toContainText('10.33 m');
  await expect(page.getByRole('img', { name: /大气绝对压强 101\.325 千帕.*高度为水银槽自由液面与管内液面间的垂直距离.*图示不按比例绘制/ })).toBeVisible();
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('atmospheric-pressure-lesson-step')).toContainText('第 4 步');
});

test('压力变化与水银/等效水选项同步更新液柱高度', async ({ page }) => {
  await page.goto(topicPath);
  await parameter(page, 'atmosphericPressureKPa').fill('100');
  await expect(page.getByText('100 kPa', { exact: true })).toBeVisible();
  await expect(readout(page)).toContainText('100.000 kPa');
  await expect(readout(page)).toContainText('749.54 mm');
  await expect(readout(page)).toContainText('10.19 m');
  await page.getByRole('button', { name: '水（等效比较）' }).click();
  await expect(page.getByRole('button', { name: '水（等效比较）' })).toHaveAttribute('aria-pressed', 'true');
  await expect(readout(page)).toContainText('当前选择：水（等效比较）柱高10.19368 m');
  await page.getByRole('button', { name: '水银' }).click();
  await expect(page.getByRole('button', { name: '水银' })).toHaveAttribute('aria-pressed', 'true');
  await expect(readout(page)).toContainText('当前选择：水银柱高0.74954 m');
});

test('320px 窄屏无横向溢出，三道练习、重载与 Hash 深链正常', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expectNoPageOverflow(page, 320);
  await expect(page.getByText(/液体静止、密度均匀、气压计管竖直/)).toBeVisible();
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['759.47', '10.33', '101396'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-atmospheric-pressure$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(parameter(page, 'atmosphericPressureKPa')).toHaveValue('101.325');
  await expectNoPageOverflow(page, 320);
});
