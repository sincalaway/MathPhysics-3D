import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-maxwell-boltzmann-speed-distribution';

test.describe('senior Maxwell-Boltzmann speed distribution', () => {
  test('默认值、温度/质量联动、进度扫描与读数', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
    await page.goto(topicUrl);
    const stage = page.getByTestId('maxwell-boltzmann-stage');
    await expect(page.getByRole('heading', { name: 'Maxwell–Boltzmann 分子速率分布', level: 1 })).toBeVisible();
    await expect(stage).toHaveAttribute('data-rms-speed-m-per-s', '516.962846');
    await expect(page.getByTestId('maxwell-boltzmann-scan-readout')).toContainText('0.00 m/s');
    await page.getByRole('slider', { name: '温度 T' }).fill('600');
    await expect(stage).toHaveAttribute('data-rms-speed-m-per-s', '731.095868');
    await page.getByRole('slider', { name: '摩尔质量 M' }).fill('112');
    await expect(stage).toHaveAttribute('data-rms-speed-m-per-s', '365.547934');
    const progress = page.getByRole('slider', { name: '观察速率扫描进度' });
    await progress.fill('0.5');
    await expect(stage).toHaveAttribute('data-progress', '0.500');
    await expect(stage.locator('[data-testid="scan-speed-marker"]')).toHaveAttribute('data-speed-m-per-s', /[1-9]/);
    await expect(page.getByTestId('maxwell-boltzmann-scan-readout')).toContainText('s/m');
    await expect(progress).toHaveAttribute('aria-valuetext', /不是时间/);
  });

  test('320px 无横向溢出、可聚焦键盘滚动且练习可提交', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicUrl);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const region = page.getByRole('region', { name: /Maxwell–Boltzmann 速率分布交互舞台/ });
    await region.focus();
    await expect(region).toBeFocused();
    const initialScrollLeft = await region.evaluate((element) => element.scrollLeft);
    await page.keyboard.press('ArrowRight');
    const scrolledRight = await region.evaluate((element) => element.scrollLeft);
    expect(scrolledRight).toBeGreaterThan(initialScrollLeft);
    await page.keyboard.press('ArrowLeft');
    await expect.poll(() => region.evaluate((element) => element.scrollLeft)).toBeLessThan(scrolledRight);
    await expect(page.getByText(/播放进度仅用于可视化/)).toBeVisible();
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('422.098');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });
});
