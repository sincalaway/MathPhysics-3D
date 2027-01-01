import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/probability-from-relative-frequency';
const title = '重复试验的相对频率与概率估计';

test.describe('junior probability from relative frequency', () => {
  test('首页入口、有限记录默认计数、来源和草稿状态可见', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.getByText('当前已有 27 个范围明确的专题')).toBeVisible();
    await page.locator('a[href*="probability-from-relative-frequency"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/probability-from-relative-frequency$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax.*Principles of Data Science.*3\.4/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: '相对频率概率估计讲解' })).toBeVisible();

    const stage = page.getByTestId('relative-frequency-stage');
    await expect(stage).toContainText('第 1 步');
    await expect(page.getByTestId('relative-frequency-trial')).toHaveCount(20);
    await expect(page.getByTestId('relative-frequency-record').locator('[data-event-occurred="true"]')).toHaveCount(13);
    await expect(page.getByTestId('relative-frequency-raw')).toHaveText('13/20');
    await expect(page.getByTestId('relative-frequency-decimal')).toHaveText('0.65');
    await expect(page.getByTestId('relative-frequency-percent')).toHaveText('65%');
    await expect(page.getByTestId('relative-frequency-interpretation')).toContainText('不保证未来频率稳定或收敛');
    await expect(page.getByRole('slider', { name: '讲解进度' })).toHaveAttribute('aria-valuetext', /不表示随机过程或真实时间/);
  });

  test('修改计数同步更新相对频率格式与讲解步骤，包括 0 次和全发生边界', async ({ page }) => {
    await page.goto(topicPath);
    const m = page.getByRole('slider', { name: '事件出现次数 m' });
    const n = page.getByRole('slider', { name: '试验总次数 n' });
    const progress = page.getByRole('slider', { name: '讲解进度' });
    await m.fill('3');
    await n.fill('8');
    await expect(page.getByTestId('relative-frequency-record').locator('[data-event-occurred="true"]')).toHaveCount(3);
    await expect(page.getByTestId('relative-frequency-raw')).toHaveText('3/8');
    await expect(page.getByTestId('relative-frequency-decimal')).toHaveText('0.375');
    await expect(page.getByTestId('relative-frequency-percent')).toHaveText('37.5%');
    await progress.press('End');
    await expect(page.getByTestId('relative-frequency-stage')).toContainText('第 4 步');
    await expect(progress).toHaveAttribute('aria-valuetext', /第 4 步，共 4 步/);

    await m.fill('0');
    await expect(page.getByTestId('relative-frequency-raw')).toHaveText('0/8');
    await expect(page.getByTestId('relative-frequency-percent')).toHaveText('0%');
    await m.fill('8');
    await expect(page.getByTestId('relative-frequency-raw')).toHaveText('8/8');
    await expect(page.getByTestId('relative-frequency-fraction')).toHaveText('1');
    await expect(page.getByTestId('relative-frequency-percent')).toHaveText('100%');
  });

  test('无效计数不输出估计；窄屏允许在图表内横向查看并可完成练习', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    const stage = page.locator('.relative-frequency-stage');
    expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

    await page.getByRole('slider', { name: '试验总次数 n' }).fill('10');
    await expect(page.getByTestId('relative-frequency-warning')).toContainText('事件发生次数 m 必须是 0 到 n');
    await expect(page.getByTestId('relative-frequency-raw')).toHaveText('—');
    await expect(page.getByTestId('relative-frequency-percent')).toHaveText('—');

    await page.getByRole('button', { name: '重置动画和参数' }).click();
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('3/8；0.375；37.5%');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/probability-from-relative-frequency$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
