import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-ideal-gas-adiabatic-first-law';

test.describe('senior ideal gas adiabatic first law', () => {
  test('目录计数、默认绝热膨胀与权威来源可见', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
    await page.goto(topicUrl);
    const stage = page.getByTestId('adiabatic-first-law-stage');
    await expect(page.getByRole('heading', { name: '单原子理想气体准静态可逆绝热过程与热力学第一定律', level: 1 })).toBeVisible();
    await expect(stage).toHaveAttribute('data-direction', 'expansion');
    await expect(stage).toHaveAttribute('data-current-temperature-k', '600.000');
    await expect(stage).toHaveAttribute('data-current-volume-l', '10.000000');
    await expect(stage).toHaveAttribute('data-work-by-j', '886.203045');
    await expect(stage).toHaveAttribute('data-delta-u-j', '-886.203045');
    await expect(stage).toHaveAttribute('data-heat-j', '0.000000');
    await expect(page.getByTestId('adiabatic-pv-curve')).toBeVisible();
    await expect(page.getByRole('link', { name: /3\.6 Adiabatic Processes for an Ideal Gas/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /3\.3 First Law of Thermodynamics/ })).toBeVisible();
  });

  test('中途状态遵循绝热路径，压缩反向及零体积端点正确', async ({ page }) => {
    await page.goto(topicUrl);
    const stage = page.getByTestId('adiabatic-first-law-stage');
    await page.getByRole('slider', { name: '动画进度' }).fill('0.5');
    await expect(stage).toHaveAttribute('data-current-volume-l', '12.500000');
    await expect(stage).toHaveAttribute('data-current-temperature-k', '517.064');
    await expect(stage).toHaveAttribute('data-current-work-by-j', '517.174173');
    await expect(stage).toHaveAttribute('data-current-heat-j', '0.000000');
    await page.getByRole('slider', { name: '初始体积 V₁' }).fill('15');
    await page.getByRole('slider', { name: '终态体积 V₂' }).fill('10');
    await page.getByRole('slider', { name: '动画进度' }).fill('1');
    await expect(stage).toHaveAttribute('data-direction', 'compression');
    await expect(stage).toHaveAttribute('data-work-by-j', /-/);
    await expect(stage).toHaveAttribute('data-delta-u-j', /^(?!-)/);
    await expect(stage).toHaveAttribute('data-heat-j', '0.000000');
    await page.getByRole('slider', { name: '初始体积 V₁' }).fill('10');
    await expect(stage).toHaveAttribute('data-direction', 'zero');
    await expect(stage).toHaveAttribute('data-work-by-j', '0.000000');
    await expect(stage).toHaveAttribute('data-delta-u-j', '0.000000');
    await expect(page.getByTestId('adiabatic-work-area')).toHaveCount(0);
  });

  test('320px 窄屏舞台可访问、方向键滚动且练习可提交', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicUrl);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const stage = page.getByRole('region', { name: /绝热过程交互舞台/ });
    await expect(stage).toBeVisible();
    await stage.focus();
    const before = await stage.evaluate((element) => element.scrollLeft);
    await stage.press('ArrowRight');
    const after = await stage.evaluate((element) => element.scrollLeft);
    expect(after - before).toBe(80);
    await stage.press('ArrowLeft');
    await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(before);
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('457.886');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });
});
