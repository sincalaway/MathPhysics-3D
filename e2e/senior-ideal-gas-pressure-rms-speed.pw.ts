import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-ideal-gas-pressure-rms-speed';

test.describe('senior ideal gas pressure and rms speed', () => {
  test('首页计数、默认动理论数值和教材来源', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
    await page.goto(topicUrl);
    const stage = page.getByTestId('rms-speed-stage');
    await expect(page.getByRole('heading', { name: '理想气体压强的微观解释与方均根速率', level: 1 })).toBeVisible();
    await expect(stage).toHaveAttribute('data-rms-speed-m-per-s', '516.962846');
    await expect(stage).toHaveAttribute('data-density-kg-per-m3', '1.400000');
    await expect(stage).toHaveAttribute('data-pressure-kinetic-kpa', '124.716939');
    await expect(stage).toHaveAttribute('data-pressure-ideal-gas-kpa', '124.716939');
    await expect(page.getByTestId('rms-speed-readouts')).toContainText('516.96 m/s');
    await expect(page.getByTestId('rms-speed-readouts')).toContainText('124.72 kPa');
    await expect(page.getByRole('link', { name: /Pressure, Temperature, and RMS Speed/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Kinetic Theory: Atomic and Molecular Explanation/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Boltzmann constant/ })).toBeVisible();
  });

  test('温度、摩尔质量和体积滑块实时更新动理论数值，进度只移动示意粒子', async ({ page }) => {
    await page.goto(topicUrl);
    const stage = page.getByTestId('rms-speed-stage');
    await page.getByRole('slider', { name: '温度 T' }).fill('600');
    await expect(stage).toHaveAttribute('data-rms-speed-m-per-s', '731.095868');
    await expect(stage).toHaveAttribute('data-pressure-kinetic-kpa', '249.433879');
    await page.getByRole('slider', { name: '摩尔质量 M' }).fill('4');
    await expect(stage).toHaveAttribute('data-rms-speed-m-per-s', '1934.297851');
    await expect(stage).toHaveAttribute('data-pressure-kinetic-kpa', '249.433879');
    await page.getByRole('slider', { name: '体积 V' }).fill('20');
    await expect(stage).toHaveAttribute('data-pressure-kinetic-kpa', '124.716939');
    await page.getByRole('slider', { name: '动画进度' }).fill('0.5');
    await expect(stage).toHaveAttribute('data-active-molecule-x', '358.000');
    await expect(stage).toHaveAttribute('data-active-molecule-direction', '-1');
  });

  test('320px 窄屏无页面横向溢出，示意边界清楚且练习可提交', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicUrl);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await expect(page.getByRole('region', { name: /理想气体动理论交互舞台/ })).toBeVisible();
    await expect(page.getByText(/不代表真实 Maxwell 速率分布/)).toBeVisible();
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('483.574');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });
});
