import { expect, test, type Locator } from '@playwright/test';

const topicTitle = '串联与并联组合的混联电路';

async function expectFormulaCanBeScrolled(formula: Locator, viewportWidth: number) {
  const metrics = await formula.evaluate((element) => {
    const scroller = element as HTMLElement;
    const math = scroller.querySelector('.katex-html');
    if (!math) return null;

    const bounds = scroller.getBoundingClientRect();
    const overflowX = getComputedStyle(scroller).overflowX;
    scroller.scrollLeft = 0;
    const start = math.getBoundingClientRect();
    const startVisibleWidth = Math.max(0, Math.min(start.right, bounds.right) - Math.max(start.left, bounds.left));
    const maxScroll = scroller.scrollWidth - scroller.clientWidth;
    scroller.scrollLeft = maxScroll;
    const end = math.getBoundingClientRect();
    const endVisibleWidth = Math.max(0, Math.min(end.right, bounds.right) - Math.max(end.left, bounds.left));
    const reachedEnd = Math.abs(scroller.scrollLeft - maxScroll) <= 1;
    const pageWidth = document.documentElement.scrollWidth;
    scroller.scrollLeft = 0;

    return { overflowX, maxScroll, startVisibleWidth, endVisibleWidth, reachedEnd, pageWidth };
  });

  expect(metrics, '公式应由 KaTeX 完整生成').not.toBeNull();
  if (!metrics) return;
  expect(metrics.overflowX).toBe('auto');
  expect(metrics.maxScroll, '长公式在窄卡片中应有可用的横向滚动距离').toBeGreaterThan(0);
  expect(metrics.startVisibleWidth, '公式左端应可见').toBeGreaterThan(0);
  expect(metrics.endVisibleWidth, '滚动到末端后公式右端应可见').toBeGreaterThan(0);
  expect(metrics.reachedEnd, '容器应能滚动到公式末端').toBe(true);
  expect(metrics.pageWidth, `公式溢出应局限在卡片内，不应撑宽 ${viewportWidth}px 页面`).toBeLessThanOrEqual(viewportWidth);
}

test('初中基础混联电路公式在首页卡片与详情窄屏中完整可查看', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('/');
  await page.getByRole('searchbox', { name: '搜索知识点、公式或符号' }).fill(topicTitle);

  const card = page.locator('.topic-card').filter({ hasText: topicTitle });
  await expect(card).toHaveCount(1);
  await card.scrollIntoViewIfNeeded();
  const preview = card.locator('.formula');
  await expect(preview.locator('.katex')).toBeVisible();
  await expect(preview.locator('.katex-error')).toHaveCount(0);
  await expect(preview).not.toHaveAttribute('tabindex');
  await expectFormulaCanBeScrolled(preview, 320);

  await card.getByRole('heading', { name: topicTitle }).click();
  await expect(page).toHaveURL(/#\/topic\/junior-mixed-series-parallel-circuit$/);
  const detailFormula = page.locator('.formula-card .formula');
  await expect(detailFormula.locator('.katex')).toBeVisible();
  await expect(detailFormula.locator('.katex-error')).toHaveCount(0);
  await expect(detailFormula).toHaveAttribute('tabindex', '0');

  for (const width of [320, 390, 1265]) {
    await page.setViewportSize({ width, height: 844 });
    await expectFormulaCanBeScrolled(detailFormula, width);
  }
});
