import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-communicating-vessels';
const title = '连通器中的液面平衡';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const readout = (page: import('@playwright/test').Page) => page.getByTestId('communicating-vessels-readout');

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

test('首页总量与初中物理数量正确，连通器主题入口保持草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-communicating-vessels$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math', { name: /公式：.*\\Delta p=\\rho gh/ })).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expectFormulaFullyVisible(page);
  await expect(readout(page)).toContainText('1000 kg/m³');
  await expect(readout(page)).toContainText('2.0 m');
  await expect(readout(page)).toContainText('19,600 Pa');
  await expect(page.locator('.communicating-vessels-svg')).toHaveAttribute('aria-label', /同一种静止液体.*三个自由液面均通大气并等高/);
});

test('调整密度和深度后压强联动，讲解明确同外压条件', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expectFormulaFullyVisible(page);
  await expect(parameter(page, 'liquidDensity')).toHaveValue('1000');
  await expect(parameter(page, 'depth')).toHaveValue('2');
  await parameter(page, 'liquidDensity').fill('800');
  await parameter(page, 'depth').fill('3');
  await expect(readout(page)).toContainText('23,520 Pa');
  await expect(page.locator('.communicating-vessels-svg')).toHaveAttribute('aria-label', /基准面处表压增量 23,520 帕/);
  await expect(page.locator('.senior-physics-note').last()).toContainText('各自由液面承受相同外压');
  await parameter(page, 'depth').fill('4');
  await expect(readout(page)).toContainText('31,360 Pa');
  await page.getByRole('slider', { name: '动画进度' }).press('Home');
  await expect(page.getByTestId('communicating-vessels-step')).toContainText('选同一水平基准面');
});

test('320px 窄屏可键盘横向查看、提交练习并刷新 Hash 深链', async ({ page }) => {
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
  for (const [index, answer] of ['1.5', '23520', '不能'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-communicating-vessels$/);
  await expect(parameter(page, 'liquidDensity')).toHaveValue('1000');
  await expect(parameter(page, 'depth')).toHaveValue('2');
  await expectNoPageOverflow(page, 320);
});
