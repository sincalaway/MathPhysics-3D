import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-acute-angle-trigonometry';
const title = '锐角三角函数：直角三角形中的边比';

test.describe('junior acute-angle trigonometry', () => {
  test('首页入口、来源、草稿状态与默认三边比正确', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.getByText('当前已有 25 个范围明确的专题')).toBeVisible();
    await page.locator('a[href*="junior-acute-angle-trigonometry"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-acute-angle-trigonometry$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax Algebra and Trigonometry 2e.*§7\.2/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax Contemporary Mathematics.*§10\.8/i })).toBeVisible();

    const stage = page.getByTestId('junior-acute-angle-trigonometry-stage');
    await expect(stage).toContainText('sin θ ≈ 0.600');
    await expect(stage).toContainText('cos θ ≈ 0.800');
    await expect(stage).toContainText('tan θ ≈ 0.750');
    await expect(stage.locator('svg[role="img"]')).toHaveAttribute('aria-label', /对边 3\.00 cm，邻边 4\.00 cm，斜边 5\.00 cm/);
    await expect(page.getByRole('heading', { name: '锐角三角函数讲解' })).toBeVisible();
  });

  test('角度、斜边和讲解步骤联动，并可正确作答三边比练习', async ({ page }) => {
    await page.goto(topicPath);
    await page.getByRole('slider', { name: '锐角 θ' }).press('End');
    await page.getByRole('slider', { name: '斜边 c' }).press('End');

    const stage = page.getByTestId('junior-acute-angle-trigonometry-stage');
    await expect(stage.locator('svg[role="img"]')).toHaveAttribute('aria-label', /θ=75\.00°；对边 7\.73 cm，邻边 2\.07 cm，斜边 8\.00 cm/);
    await expect(stage).toContainText('sin θ ≈ 0.966');
    await expect(stage).toContainText('cos θ ≈ 0.259');
    await expect(stage).toContainText('tan θ ≈ 3.732');

    const progress = page.getByRole('slider', { name: '讲解进度' });
    await progress.focus();
    await progress.press('End');
    await expect(progress).toHaveAttribute('aria-valuetext', /第 3 步，共 3 步.*只切换步骤，不表示真实时间/);
    await expect(stage.getByTestId('junior-acute-angle-trigonometry-step')).toContainText('固定 θ');

    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('3/5');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });

  test('320px 窄屏、键盘横向滚动和深链刷新稳定', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-acute-angle-trigonometry-stage');
    await stage.focus();
    await expect(stage).toHaveAttribute('tabindex', '0');
    expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
    await page.keyboard.press('ArrowRight');
    expect(await stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/junior-acute-angle-trigonometry$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
