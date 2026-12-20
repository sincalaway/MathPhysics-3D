import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-monomial-multiply-polynomial';
const title = '单项式乘多项式（两项正系数）';

test.describe('junior monomial multiply polynomial', () => {
  test('首页入口、默认表达式、来源和草稿状态正确', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await page.locator('a[href*="junior-monomial-multiply-polynomial"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-monomial-multiply-polynomial$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax.*6\.3/i })).toBeVisible();
    await expect(page.getByTestId('junior-monomial-multiply-stage').getByRole('img')).toHaveAttribute('aria-label', /3x\(2 \+ 3x\).*6x.*9x².*x·x=x²/);
  });
  test('正整数控件驱动逐项分配、汇总和三阶段动画', async ({ page }) => {
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-monomial-multiply-stage');
    await expect(stage.getByTestId('junior-monomial-multiply-input')).toContainText('3x(2 + 3x)');
    await page.locator('#parameter-k').fill('4');
    await expect(stage.getByTestId('junior-monomial-multiply-readout')).toContainText('8x + 12x²');
    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.fill('0');
    await expect(stage.getByTestId('junior-monomial-multiply-progress')).toContainText('第 1 步');
    await progress.fill('0.5');
    await expect(stage.getByTestId('junior-monomial-multiply-status')).toContainText('逐项相乘');
    await progress.fill('1');
    await expect(stage.getByTestId('junior-monomial-multiply-status')).toContainText('汇总');
  });
  test('最大系数在 320px 视口下不使 SVG 文字越界', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    for (const key of ['k', 'a', 'b']) await page.locator(`#parameter-${key}`).fill('6');
    await page.getByRole('slider', { name: '动画进度' }).fill('1');
    const svg = page.getByTestId('junior-monomial-multiply-stage').getByRole('img');
    await expect(svg).toHaveAttribute('aria-label', /36x \+ 36x²/);
    const overflow = await svg.locator('text').evaluateAll((nodes) => nodes.flatMap((node) => {
      const text = node as SVGGraphicsElement;
      const box = text.getBBox();
      const anchor = Number(text.getAttribute('x'));
      const limits: Record<number, [number, number]> = { 136: [26, 246], 412: [314, 510], 654: [574, 734] };
      const [left, right] = limits[anchor] ?? [0, 760];
      return box.x < left - 1 || box.x + box.width > right + 1 ? [text.textContent] : [];
    }));
    expect(overflow).toEqual([]);
  });
  test('320px 窄屏无溢出，练习可提交且刷新恢复默认值', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('8x+12x²');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
    await page.reload();
    await expect(page.locator('#parameter-k')).toHaveValue('3');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
