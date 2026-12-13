import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-ellipse-focus-directrix-eccentricity';
const readout = (page: Page) => page.locator('.ellipse-focus-directrix-readout');
const progress = (page: Page) => page.getByRole('slider', { name: '动画进度' });
const eccentricity = (page: Page) => page.getByRole('slider', { name: '离心率 e' });

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('椭圆焦点—准线动画区域不可达');
}

test('首页计数更新，专题存在且保持草稿未审核', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '椭圆焦点—准线距离比与离心率', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('水平右焦点显示 x=a/e 准线且距离比等于 e', async ({ page }) => {
  await page.goto(topicUrl);
  await progress(page).fill('1');
  await expect(readout(page)).toContainText('对应元素右焦点 · F=(3, 0) · x=8.333');
  await expect(readout(page)).toContainText('PF/PD=0.6=e=0.6');
  await expect(page.getByRole('img', { name: /水平长轴标准椭圆.*PF\/PD=0\.6=e=0\.6/ })).toBeVisible();
});

test('切换竖直长轴时配对上焦点和 y 准线', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '竖直长轴' }).click();
  await progress(page).fill('1');
  await expect(readout(page)).toContainText('上焦点 · F=(0, 3) · y=8.333');
  await expect(readout(page)).toContainText('PF/PD=0.6=e=0.6');
});

test('负侧焦点与负侧准线正确配对', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '左／下侧' }).click();
  await progress(page).fill('1');
  await expect(readout(page)).toContainText('左焦点 · F=(−3, 0) · x=−8.333');
  await expect(readout(page)).toContainText('PF/PD=0.6=e=0.6');
});

test('改变离心率或半长轴后仍满足 PF/PD=e 且准线位置按 a/e 更新', async ({ page }) => {
  await page.goto(topicUrl);
  await eccentricity(page).fill('0.8');
  await page.getByRole('slider', { name: '半长轴 a' }).fill('4');
  await progress(page).fill('1');
  await expect(readout(page)).toContainText('PF/PD=0.8=e=0.8');
  await expect(readout(page)).toContainText('x=5');
});

test('320px 窄屏可键盘访问、横向查看、播放与重置', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /椭圆焦点—准线距离比动画/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  const play = page.getByRole('button', { name: '播放动画' });
  await play.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(eccentricity(page)).toHaveValue('0.6');
  await expect(page.getByRole('button', { name: '水平长轴' })).toHaveAttribute('aria-pressed', 'true');
  await expect(progress(page)).toHaveValue('0');
});
