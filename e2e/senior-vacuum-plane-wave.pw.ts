import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-vacuum-plane-wave';

test.describe('senior vacuum plane wave', () => {
  test('目录、默认物理读数、近似节点与权威来源', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
    await page.goto(topicUrl);
    const stage = page.getByTestId('vacuum-plane-wave-stage');
    const waveSvg = page.locator('svg.vacuum-plane-wave-svg');
    await expect(page.getByRole('heading', { name: '真空正弦平面电磁波传播', level: 1 })).toBeVisible();
    await expect(stage).toHaveAttribute('data-wavelength-m', '2.99792458');
    await expect(stage).toHaveAttribute('data-is-field-node', 'true');
    await expect(stage).toHaveAttribute('data-instantaneous-energy-flow-direction', 'none');
    await expect(waveSvg).toHaveAccessibleName(/同相.*近似节点.*瞬时能流按零显示（无方向）.*平均能流沿 \+x/);
    await expect(page.getByTestId('vacuum-plane-wave-readouts')).toContainText('0.400 μT');
    await expect(page.getByRole('link', { name: /OpenStax.*Plane Electromagnetic Waves/ })).toBeVisible();
  });

  test('方向反转、固定坐标反相、非节点与进度映射真实联动', async ({ page }) => {
    await page.goto(topicUrl);
    const progress = page.getByRole('slider', { name: '一个周期相位进度' });
    const stage = page.getByTestId('vacuum-plane-wave-stage');
    const waveSvg = page.locator('svg.vacuum-plane-wave-svg');
    await progress.fill('0.25');
    await page.getByRole('button', { name: '−x' }).click();
    await expect(stage).toHaveAttribute('data-direction', '-1');
    await expect(stage).toHaveAttribute('data-instantaneous-energy-flow-direction', '-1');
    await expect(waveSvg).toHaveAccessibleName(/反相.*相位在容差外，瞬时 E×B 沿 −x.*平均能流沿 −x/);
    await page.locator('#parameter-frequencyMHz').fill('200');
    await expect(stage).toHaveAttribute('data-wavelength-m', '1.49896229');
    await progress.fill('0');
    await expect(stage).toHaveAttribute('data-is-field-node', 'true');
    await expect(stage).toHaveAttribute('data-instantaneous-energy-flow-direction', 'none');
    await expect(waveSvg).toHaveAccessibleName(/近似节点.*瞬时能流按零显示（无方向）.*平均能流沿 −x/);
    await progress.fill('1');
    await expect(progress).toHaveAttribute('aria-valuetext', /一个周期相位进度 100%.*不是波的产生过程/);
  });

  test('练习可提交且 320px 无页面横向溢出', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicUrl);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('2.998');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
    await expect(page.getByRole('region', { name: /真空平面电磁波交互舞台/ })).toBeVisible();
  });
});
