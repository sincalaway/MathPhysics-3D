import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-difference-of-squares';
const title = '平方差公式（共轭二项式）';

test.describe('junior difference of squares', () => {
  test('首页入口、默认平方差、来源和草稿状态正确', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await page.locator('a[href*="junior-difference-of-squares"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-difference-of-squares$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax.*6\.4/i })).toBeVisible();
    await expect(page.getByTestId('junior-difference-of-squares-stage').getByRole('img')).toHaveAttribute('aria-label', /\(x \+ 4\)\(x − 4\).*x² − 16/);
  });

  test('参数驱动四次分配并在第五步呈现交叉项相消', async ({ page }) => {
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-difference-of-squares-stage');
    await expect(stage.getByTestId('junior-difference-of-squares-input')).toHaveText('(x + 4)(x − 4)');
    await page.locator('#parameter-a').fill('5');
    await expect(stage.getByTestId('junior-difference-of-squares-readout')).toContainText('x² − 25');
    const progress = page.getByRole('slider', { name: '动画进度' });
    for (const [value, step] of [['0', '第 1 步'], ['0.2', '第 2 步'], ['0.4', '第 3 步'], ['0.6', '第 4 步'], ['1', '第 5 步']]) {
      await progress.fill(value);
      await expect(stage.getByTestId('junior-difference-of-squares-progress')).toContainText(step);
    }
    await expect(stage.getByTestId('junior-difference-of-squares-middle')).toContainText('−5x + 5x = 0');
    await expect(stage.getByTestId('junior-difference-of-squares-expanded')).toHaveText('x² − 25');
  });

  test('最大参数在 320px 下页面无溢出且 SVG 卡片文字不越界', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    await page.locator('#parameter-a').fill('6');
    await page.getByRole('slider', { name: '动画进度' }).fill('1');
    const stage = page.getByTestId('junior-difference-of-squares-stage');
    await expect(stage.getByTestId('junior-difference-of-squares-expanded')).toHaveText('x² − 36');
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
    await question.getByRole('textbox', { name: '练习答案' }).fill('x²−25');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
    await page.reload();
    await expect(page.locator('#parameter-a')).toHaveValue('4');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
