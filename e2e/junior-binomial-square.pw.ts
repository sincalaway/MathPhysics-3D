import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-binomial-square';
const title = '完全平方公式（平方二项式）';

test.describe('junior binomial square', () => {
  test('首页入口、默认公式、来源和草稿状态正确', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await page.locator('a[href*="junior-binomial-square"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-binomial-square$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax.*6\.4/i })).toBeVisible();
    await expect(page.getByTestId('junior-binomial-square-stage').getByRole('img')).toHaveAttribute('aria-label', /\(x \+ 4\)².*x² \+ 8x \+ 16/);
  });

  test('正负号切换后交叉项同号相加，最终公式与参数同步变化', async ({ page }) => {
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-binomial-square-stage');
    await expect(stage.getByTestId('junior-binomial-square-input')).toHaveText('(x + 4)²');
    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.fill('1');
    await expect(stage.getByTestId('junior-binomial-square-expanded')).toHaveText('x² + 8x + 16');
    await page.getByRole('button', { name: /减号/ }).click();
    await page.locator('#parameter-a').fill('5');
    await expect(stage.getByTestId('junior-binomial-square-input')).toHaveText('(x − 5)²');
    await expect(stage.getByTestId('junior-binomial-square-readout')).toContainText('x² − 10x + 25');
    for (const [value, step] of [['0', '第 1 步'], ['0.2', '第 2 步'], ['0.4', '第 3 步'], ['0.6', '第 4 步'], ['1', '第 5 步']]) {
      await progress.fill(value);
      await expect(stage.getByTestId('junior-binomial-square-progress')).toContainText(step);
    }
    await expect(stage.getByTestId('junior-binomial-square-middle')).toContainText('−5x − 5x = −10x');
    await expect(stage.getByTestId('junior-binomial-square-expanded')).toHaveText('x² − 10x + 25');
  });

  test('最大参数在 320px 下页面无溢出且 SVG 卡片文字不越界', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    await page.getByRole('button', { name: /减号/ }).click();
    await page.locator('#parameter-a').fill('6');
    await page.getByRole('slider', { name: '动画进度' }).fill('1');
    const stage = page.getByTestId('junior-binomial-square-stage');
    await expect(stage.getByTestId('junior-binomial-square-expanded')).toHaveText('x² − 12x + 36');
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

  test('320px 窄屏练习可提交，刷新恢复默认参数和加号状态', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('x²−10x+25');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
    await page.getByRole('button', { name: /减号/ }).click();
    await page.locator('#parameter-a').fill('6');
    await page.reload();
    await expect(page.locator('#parameter-a')).toHaveValue('4');
    await expect(page.getByRole('button', { name: /加号/ })).toHaveAttribute('aria-pressed', 'true');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
