import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-floating-equilibrium';
const title = '物体漂浮与悬浮的平衡条件';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const readout = (page: import('@playwright/test').Page) => page.getByTestId('floating-equilibrium-readout');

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

test('首页计数和新主题默认漂浮平衡读数正确，内容保持草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-floating-equilibrium$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math', { name: /公式：.*V_\{\\text\{排\}\}/ })).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expectFormulaFullyVisible(page);
  await expect(readout(page)).toContainText('60%');
  await expect(readout(page)).toContainText('1.20 L');
  await expect(readout(page)).toContainText('11.76 N');
  await expect(page.getByRole('img', { name: /漂浮平衡.*浸没 60%/ })).toBeVisible();
});

test('调节密度可切换漂浮、中性悬浮和无自由漂浮平衡状态', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expectFormulaFullyVisible(page);
  const diagram = page.locator('.floating-equilibrium-svg');
  await expect(diagram).toHaveAttribute('aria-label', /漂浮平衡.*浸没 60%/);
  await parameter(page, 'objectDensity').fill('1000');
  await expect(diagram).toHaveAttribute('aria-label', /完全浸没中性悬浮/);
  await expect(readout(page)).toContainText('100%');
  await parameter(page, 'fluidDensity').fill('800');
  await parameter(page, 'objectDensity').fill('1200');
  await parameter(page, 'volumeLiters').fill('1');
  await expect(diagram).toHaveAttribute('aria-label', /没有无外力支撑的自由漂浮平衡/);
  await expect(diagram).toHaveAttribute('aria-label', /净力向下 3\.92 牛/);
  await expect(readout(page)).toContainText('7.84 N');
  await expect(readout(page)).toContainText('11.76 N');
});

test('320px 窄屏可键盘查看动画、提交三道练习并刷新 Hash 深链', async ({ page }) => {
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
  for (const [index, answer] of ['60%；1.50 L', '浮力等于物重，均为11.76 N', '不能；7.84 N；11.76 N'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-floating-equilibrium$/);
  await expect(parameter(page, 'fluidDensity')).toHaveValue('1000');
  await expect(parameter(page, 'objectDensity')).toHaveValue('600');
  await expect(parameter(page, 'volumeLiters')).toHaveValue('2');
  await expectNoPageOverflow(page, 320);
});
