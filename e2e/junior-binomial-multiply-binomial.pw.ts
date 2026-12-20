import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-binomial-multiply-binomial';
const title = '两个二项式相乘（正系数）';

test.describe('junior binomial multiply binomial', () => {
  test('首页入口、默认展开式、来源和草稿状态正确', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await page.locator('a[href*="junior-binomial-multiply-binomial"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-binomial-multiply-binomial$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax.*6\.3/i })).toBeVisible();
    await expect(page.getByTestId('junior-binomial-multiply-stage').getByRole('img')).toHaveAttribute('aria-label', /\(2x \+ 3\)\(x \+ 4\).*2x² \+ 11x \+ 12/);
  });

  test('四个系数驱动四次分配及中间同类项合并', async ({ page }) => {
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-binomial-multiply-stage');
    await expect(stage.getByTestId('junior-binomial-multiply-input')).toHaveText('(2x + 3)(x + 4)');
    await page.locator('#parameter-d').fill('1');
    await expect(stage.getByTestId('junior-binomial-multiply-readout')).toContainText('2x² + 5x + 3');
    const progress = page.getByRole('slider', { name: '动画进度' });
    for (const [value, step] of [['0', '第 1 步'], ['0.25', '第 2 步'], ['0.5', '第 3 步'], ['0.75', '第 4 步'], ['1', '第 5 步']]) {
      await progress.fill(value);
      await expect(stage.getByTestId('junior-binomial-multiply-progress')).toContainText(step);
    }
    await expect(stage.getByTestId('junior-binomial-multiply-middle')).toContainText('2x + 3x = 5x');
  });

  test('最大系数在 320px 下页面无溢出且 SVG 卡片文字不越界', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    for (const key of ['a', 'b', 'c', 'd']) await page.locator(`#parameter-${key}`).fill('6');
    await page.getByRole('slider', { name: '动画进度' }).fill('1');
    const stage = page.getByTestId('junior-binomial-multiply-stage');
    await expect(stage.getByTestId('junior-binomial-multiply-expanded')).toHaveText('36x² + 72x + 36');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const svg = stage.getByRole('img');
    const overflow = await svg.locator('text').evaluateAll((nodes) => nodes.flatMap((node) => {
      const text = node as SVGGraphicsElement;
      const box = text.getBBox();
      const anchor = Number(text.getAttribute('x'));
      const limits: Record<number, [number, number]> = { 194: [26, 362], 566: [398, 734], 380: [0, 760] };
      const [left, right] = limits[anchor] ?? [0, 760];
      return box.x < left - 1 || box.x + box.width > right + 1 ? [text.textContent] : [];
    }));
    expect(overflow).toEqual([]);
  });

  test('320px 窄屏练习可提交，刷新恢复默认参数', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('6x²+7x+2');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
    await page.reload();
    await expect(page.locator('#parameter-a')).toHaveValue('2');
    await expect(page.locator('#parameter-d')).toHaveValue('4');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
