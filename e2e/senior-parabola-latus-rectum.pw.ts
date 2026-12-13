import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-parabola-latus-rectum';
const readout = (page: Page) => page.locator('.parabola-latus-rectum-readout');
const progress = (page: Page) => page.getByRole('slider', { name: '动画进度' });
const parameter = (page: Page) => page.getByRole('slider', { name: '顶点到焦点距离 p' });

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('抛物线通径动画区域不可达');
}

test('首页统计更新到120项，专题开放且标为未审核草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '标准抛物线通径长度', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('水平右开口显示焦点处竖直通径、端点和 4p 长度', async ({ page }) => {
  await page.goto(topicUrl);
  await progress(page).fill('1');
  await expect(readout(page)).toContainText('y² = 12x');
  await expect(readout(page)).toContainText('F=(3,0)；x=3');
  await expect(readout(page)).toContainText('(3,−6)、(3,6)');
  await expect(readout(page)).toContainText('L = 4p = 12');
  await expect(page.getByRole('img', { name: /水平向右的抛物线 y² = 12x.*通径长度 12/ })).toBeVisible();
});

test('竖直上开口显示焦点处水平通径与对称端点', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '竖直向上' }).click();
  await progress(page).fill('1');
  await expect(readout(page)).toContainText('x² = 12y');
  await expect(readout(page)).toContainText('F=(0,3)；y=3');
  await expect(readout(page)).toContainText('(−6,3)、(6,3)');
  await expect(readout(page)).toContainText('L = 4p = 12');
});

test('改变正参数 p 后方程、焦点、端点和通径长度同步变化', async ({ page }) => {
  await page.goto(topicUrl);
  await parameter(page).fill('4');
  await progress(page).fill('1');
  await expect(readout(page)).toContainText('y² = 16x');
  await expect(readout(page)).toContainText('F=(4,0)；x=4');
  await expect(readout(page)).toContainText('(4,−8)、(4,8)');
  await expect(readout(page)).toContainText('L = 4p = 16');
});

test('动画进度使通径由焦点向两端展开且辅助线保持完整长度', async ({ page }) => {
  await page.goto(topicUrl);
  await progress(page).fill('0.5');
  await expect(page.getByRole('img', { name: /当前已展开 50%/ })).toBeVisible();
  const activeLine = page.locator('.parabola-latus-rectum-active');
  await expect(activeLine).toHaveAttribute('x1', '308');
  await expect(activeLine).toHaveAttribute('x2', '308');
  await expect(activeLine).toHaveAttribute('y1', '288');
  await expect(activeLine).toHaveAttribute('y2', '192');
});

test('320px 窄屏可键盘访问动画、横向查看、播放和重置', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /标准抛物线通径动画/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  await parameter(page).fill('5');
  await page.getByRole('button', { name: '竖直向上' }).click();
  await progress(page).fill('0.5');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(parameter(page)).toHaveValue('3');
  await expect(page.getByRole('button', { name: '水平向右' })).toHaveAttribute('aria-pressed', 'true');
  await expect(progress(page)).toHaveValue('0');
});
