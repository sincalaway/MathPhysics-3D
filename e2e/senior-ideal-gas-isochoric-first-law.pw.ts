import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-ideal-gas-isochoric-first-law';
const readIsochoricLine = async (line: ReturnType<import('@playwright/test').Page['getByTestId']>) => line.evaluate((el) => ({
  x1: Number(el.getAttribute('x1')),
  y1: Number(el.getAttribute('y1')),
  x2: Number(el.getAttribute('x2')),
  y2: Number(el.getAttribute('y2')),
}));

test.describe('senior ideal gas isochoric first law', () => {
  test('目录计数、默认10 L读数、真实等容竖线和来源', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
    await page.goto(topicUrl);
    const stage = page.getByTestId('isochoric-first-law-stage');
    const volumeSlider = page.getByRole('slider', { name: '固定体积 V' });
    await expect(page.getByRole('heading', { name: '单原子理想气体等容过程与热力学第一定律', level: 1 })).toBeVisible();
    await expect(stage).toHaveAttribute('data-direction', 'heating');
    await expect(stage).toHaveAttribute('data-current-temperature-k', '300.000');
    await expect(stage).toHaveAttribute('data-work-by-j', '0.000000');
    await expect(stage).toHaveAttribute('data-zero-state', 'false');
    await expect(volumeSlider).toHaveValue('10');
    await expect(stage).toHaveAttribute('data-volume-l', '10.000');
    await expect(page.getByTestId('isochoric-first-law-readouts')).toContainText('10.000 L');
    const heating = await readIsochoricLine(page.getByTestId('pv-isochoric-line'));
    expect(heating.x1).toBe(heating.x2);
    expect(heating.y1).toBeGreaterThan(heating.y2);
    await expect(page.getByRole('link', { name: /First Law of Thermodynamics/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Thermodynamic Processes/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Heat Capacities of an Ideal Gas/ })).toBeVisible();
  });

  test('温度滑块控制压力方向和零温差端点，练习可提交', async ({ page }) => {
    await page.goto(topicUrl);
    const stage = page.getByTestId('isochoric-first-law-stage');
    await page.getByRole('slider', { name: '动画进度' }).fill('0.5');
    await expect(stage).toHaveAttribute('data-current-temperature-k', '375.000');
    await page.getByRole('slider', { name: '初温 T₁' }).fill('400');
    await page.getByRole('slider', { name: '终温 T₂' }).fill('250');
    await expect(stage).toHaveAttribute('data-direction', 'cooling');
    await expect(stage).toHaveAttribute('data-work-by-j', '0.000000');
    const cooling = await readIsochoricLine(stage.getByTestId('pv-isochoric-line'));
    expect(cooling.x1).toBe(cooling.x2);
    expect(cooling.y1).toBeLessThan(cooling.y2);
    await page.getByRole('slider', { name: '终温 T₂' }).fill('400');
    await expect(stage).toHaveAttribute('data-direction', 'zero');
    await expect(stage).toHaveAttribute('data-heat-j', '0.000000');
    const zero = await readIsochoricLine(stage.getByTestId('pv-isochoric-line'));
    expect(zero.x1).toBe(zero.x2);
    expect(zero.y1).toBe(zero.y2);
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('0');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });

  test('320px 窄屏由现有宿主处理方向键滚动且无页面溢出', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicUrl);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const stage = page.getByRole('region', { name: /等容过程交互舞台/ });
    await stage.focus();
    const before = await stage.evaluate((el) => el.scrollLeft);
    await stage.press('ArrowRight');
    const after = await stage.evaluate((el) => el.scrollLeft);
    expect(after - before).toBe(80);
    await stage.press('ArrowLeft');
    await expect.poll(() => stage.evaluate((el) => el.scrollLeft)).toBe(before);
  });
});
