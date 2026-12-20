import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';
const topicUrl = '/#/topic/senior-ideal-gas-isobaric-first-law';

test.describe('senior ideal gas isobaric first law', () => {
  test('目录计数、默认能量读数、来源和方向', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
    await page.goto(topicUrl);
    const stage = page.getByTestId('isobaric-first-law-stage');
    await expect(page.getByRole('heading', { name: '单原子理想气体准静态等压过程与热力学第一定律', level: 1 })).toBeVisible();
    await expect(stage).toHaveAttribute('data-direction', 'expansion');
    await expect(stage).toHaveAttribute('data-current-temperature-k', '300.000');
    await expect(stage).toHaveAttribute('data-work-by-j', '623.584696');
    await expect(stage).toHaveAttribute('data-heat-j', '1558.961741');
    await expect(stage).toHaveAttribute('data-zero-state', 'false');
    await expect(page.getByTestId('work-area')).toHaveAttribute('aria-label', '功的绝对值面积 623.58 J');
    await expect(page.getByTestId('gas-fill')).toHaveAttribute('data-gas-width', /[1-9]/);
    const piston = page.getByTestId('vertical-sealing-piston');
    await expect(piston).toHaveAttribute('data-testid', 'vertical-sealing-piston');
    await expect(piston).toHaveAttribute('x1', await piston.getAttribute('x2'));
    await expect(page.getByRole('link', { name: /First Law of Thermodynamics/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Thermodynamic Processes/ })).toBeVisible();
  });

  test('进度、降温和零变化真实更新方向与符号', async ({ page }) => {
    await page.goto(topicUrl);
    const stage = page.getByTestId('isobaric-first-law-stage');
    await page.getByRole('slider', { name: '动画进度' }).fill('0.5');
    await expect(stage).toHaveAttribute('data-current-temperature-k', '375.000');
    await page.getByRole('slider', { name: '初温 T₁' }).fill('400');
    await page.getByRole('slider', { name: '终温 T₂' }).fill('250');
    await expect(stage).toHaveAttribute('data-direction', 'compression');
    await expect(stage).toHaveAttribute('data-work-by-j', '-623.584696');
    await expect(stage).toHaveAttribute('data-heat-j', '-1558.961741');
    await expect(page.getByTestId('work-area')).toBeVisible();
    await page.getByRole('slider', { name: '终温 T₂' }).fill('400');
    await expect(stage).toHaveAttribute('data-direction', 'zero');
    await expect(stage).toHaveAttribute('data-work-by-j', '0.000000');
    await expect(stage).toHaveAttribute('data-heat-j', '0.000000');
    await expect(stage).toHaveAttribute('data-zero-state', 'true');
    await expect(page.getByTestId('work-area')).toHaveCount(0);
    await expect(page.getByTestId('pv-direction-arrow')).toHaveCount(0);
  });

  test('320px 窄屏舞台可访问、方向键滚动且练习可提交', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicUrl);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const stage = page.getByRole('region', { name: /等压过程交互舞台/ });
    await expect(stage).toBeVisible();
    await stage.focus();
    const before = await stage.evaluate((el) => el.scrollLeft);
    await stage.press('ArrowRight');
    const after = await stage.evaluate((el) => el.scrollLeft);
    expect(after - before).toBe(80);
    await stage.press('ArrowLeft');
    await expect.poll(() => stage.evaluate((el) => el.scrollLeft)).toBe(before);
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('623.585');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });
});
