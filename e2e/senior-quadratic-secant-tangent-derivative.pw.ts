import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-quadratic-secant-tangent-derivative';
const readout = (page: Page) => page.locator('.quadratic-sec-tan-readout');

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 160; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('割线—切线动画区域不可达');
}

test('首页显示120 项和36 个高中数学主题，能进入导数草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '二次函数割线趋近切线与导数', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认状态显示 y=x² 上的 P、Q、割线斜率与切线导数', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(readout(page)).toContainText('P=(1, 1)');
  await expect(readout(page)).toContainText('Q=(2, 4)');
  await expect(readout(page)).toContainText('m_sec=2a+h=3');
  await expect(readout(page)).toContainText('f′(a)=2a=2');
  await expect(page.getByRole('img', { name: /固定二次函数 y=x².*P=\(1, 1\).*Q=\(2, 4\)/ })).toBeVisible();
  await expect(page.locator('[data-testid="quadratic-curve"]')).toBeVisible();
  await expect(page.locator('[data-testid="secant-line"]')).toBeVisible();
  await expect(page.locator('[data-testid="tangent-line"]')).toBeVisible();
});

test('h取正负值时两侧割线斜率分别按 2a+h 靠近 2a', async ({ page }) => {
  await page.goto(topicUrl);
  const hSlider = page.getByRole('slider', { name: '割线步长 h（含 0 的极限目标）' });
  await hSlider.fill('0.1');
  await expect(readout(page)).toContainText('m_sec=2a+h=2.1');
  await expect(readout(page)).toContainText('f′(a)=2a=2');
  await hSlider.fill('-0.1');
  await expect(readout(page)).toContainText('m_sec=2a+h=1.9');
  await expect(page.locator('[data-testid="secant-line"]')).toBeVisible();
});

test('h=0 与动画终点都只呈现极限目标，不计算差商或绘制割线', async ({ page }) => {
  await page.goto(topicUrl);
  const hSlider = page.getByRole('slider', { name: '割线步长 h（含 0 的极限目标）' });
  await hSlider.fill('0');
  await expect(readout(page)).toContainText('h→0（极限目标；差商定义要求 h≠0）');
  await expect(readout(page)).not.toContainText('m_sec=');
  await expect(page.locator('[data-testid="tangent-line"]')).toBeVisible();
  await expect(page.locator('[data-testid="secant-line"]')).toHaveCount(0);
  await expect(page.locator('svg.quadratic-sec-tan-svg')).toHaveAttribute('aria-label', /差商定义要求 h≠0/);

  await hSlider.fill('0.5');
  await page.getByRole('slider', { name: '动画进度' }).fill('1');
  await expect(readout(page)).toContainText('h→0（极限目标；差商定义要求 h≠0）');
  await expect(readout(page)).not.toContainText('m_sec=');
  await expect(page.locator('[data-testid="secant-line"]')).toHaveCount(0);
});

test('320px 窄屏无页面横溢出，动画区域可键盘横向查看且参数控件可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /二次函数割线趋近切线动画，可横向滚动查看/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  const aSlider = page.getByRole('slider', { name: '切点横坐标 a' });
  await aSlider.focus();
  await page.keyboard.press('End');
  await expect(readout(page)).toContainText('P=(4, 16)');
  await page.keyboard.press('Home');
  await expect(readout(page)).toContainText('P=(−4, 16)');
  await aSlider.fill('2');
  await expect(readout(page)).toContainText('P=(2, 4)');
  await page.getByRole('button', { name: '播放动画' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).focus();
  await page.keyboard.press('Space');
  await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
  await page.getByRole('button', { name: '重置动画和参数' }).focus();
  await page.keyboard.press('Enter');
  await expect(aSlider).toHaveValue('1');
});
