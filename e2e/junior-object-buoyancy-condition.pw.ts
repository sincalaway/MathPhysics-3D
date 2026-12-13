import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-object-buoyancy-condition';
const title = '物体的浮沉条件';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const readout = (page: import('@playwright/test').Page) => page.getByTestId('buoyancy-condition-readout');

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

async function expectFormulaFullyVisible(page: import('@playwright/test').Page) {
  const formula = page.locator('.formula-card .formula');
  const rendered = formula.locator('.katex-html');
  await expect(rendered).toBeVisible();
  const [container, content] = await Promise.all([formula.boundingBox(), rendered.boundingBox()]);
  expect(container).not.toBeNull();
  expect(content).not.toBeNull();
  expect(content!.x).toBeGreaterThanOrEqual(container!.x - 1);
  expect(content!.x + content!.width).toBeLessThanOrEqual(container!.x + container!.width + 1);
}

test('首页计数与浮沉入口正确，主题显示草稿、公式和默认受力读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-object-buoyancy-condition$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math', { name: /公式：.*F_\{\\text\{合\}\}/ })).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expectFormulaFullyVisible(page);
  await expect(readout(page)).toContainText('1000 kg/m³');
  await expect(readout(page)).toContainText('800 kg/m³');
  await expect(readout(page)).toContainText('19.60 N');
  await expect(readout(page)).toContainText('15.68 N');
  await expect(readout(page)).toContainText('+3.92 N · 向上');
  await expect(page.getByRole('img', { name: /浮力 19.60 牛，物重 15.68 牛，合力 \+3.92 牛/ })).toBeVisible();
});

test('调节密度和体积后读数联动，讲解进度切换到合力判断', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expectFormulaFullyVisible(page);
  await parameter(page, 'fluidDensity').fill('800');
  await parameter(page, 'objectDensity').fill('1200');
  await parameter(page, 'volumeLiters').fill('0.5');
  await expect(readout(page)).toContainText('3.92 N');
  await expect(readout(page)).toContainText('5.88 N');
  await expect(readout(page)).toContainText('-1.96 N · 向下');
  await expect(page.getByRole('img', { name: /下沉趋势/ })).toBeVisible();
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('buoyancy-condition-step')).toContainText('判断合力与初始加速度');
  await expect(page.getByText(/讲解进度只切换说明步骤，不代表物理时间/)).toBeVisible();
});

test('320px 窄屏支持键盘横向查看、三道练习和 Hash 深链刷新', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectFormulaFullyVisible(page);
  await expectNoPageOverflow(page, 320);
  const region = page.getByRole('region', { name: /可横向滚动.*左右方向键查看/ });
  expect(await region.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await region.evaluate((element) => element.clientWidth));
  await region.focus();
  await page.keyboard.press('ArrowRight');
  expect(await region.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['上浮趋势', '中性（无初始加速度）', '下沉趋势'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-object-buoyancy-condition$/);
  await expect(parameter(page, 'fluidDensity')).toHaveValue('1000');
  await expect(parameter(page, 'objectDensity')).toHaveValue('800');
  await expect(parameter(page, 'volumeLiters')).toHaveValue('2');
  await expectNoPageOverflow(page, 320);
});
