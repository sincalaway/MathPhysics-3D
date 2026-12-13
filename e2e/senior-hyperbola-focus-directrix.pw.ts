import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-hyperbola-focus-directrix-eccentricity';
const readout = (page: Page) => page.locator('.hyperbola-focus-directrix-readout');
const progress = (page: Page) => page.getByRole('slider', { name: '动画进度' });
const eccentricity = (page: Page) => page.getByRole('slider', { name: '离心率 e' });

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('双曲线焦点—准线动画区域不可达');
}

test('首页计数为120，专题存在且保持草稿未审核', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '双曲线焦点—准线距离比与离心率', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('水平右支展示对应焦点、准线和 PF/PD=e', async ({ page }) => {
  await page.goto(topicUrl);
  await progress(page).fill('1');
  await expect(readout(page)).toContainText('对应元素右支 · F=(5.25, 0) · x=1.714');
  await expect(readout(page)).toContainText('PF/PD=1.75=e=1.75');
  await expect(page.getByRole('img', { name: /水平实轴双曲线右支.*PF\/PD=1\.75=e=1\.75/ })).toBeVisible();
});

test('切换竖直方向时匹配上支焦点与 y 准线', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '竖直实轴' }).click();
  await progress(page).fill('1');
  await expect(readout(page)).toContainText('标准双曲线y²/9 − x²/18.563 = 1');
  await expect(readout(page)).toContainText('上支 · F=(0, 5.25) · y=1.714');
  await expect(readout(page)).toContainText('PF/PD=1.75=e=1.75');
});

test('切换到负分支时配对负焦点和负准线', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '左／下支' }).click();
  await progress(page).fill('1');
  await expect(readout(page)).toContainText('左支 · F=(−5.25, 0) · x=−1.714');
  await expect(readout(page)).toContainText('PF/PD=1.75=e=1.75');
});

test('改变 e 或 a 后比值仍等于 e，准线位置按 a/e 更新', async ({ page }) => {
  await page.goto(topicUrl);
  await eccentricity(page).fill('2.25');
  await page.getByRole('slider', { name: '半实轴 a' }).fill('4');
  await progress(page).fill('1');
  await expect(readout(page)).toContainText('PF/PD=2.25=e=2.25');
  await expect(readout(page)).toContainText('x=1.778');
});

test('320px 窄屏可键盘访问、播放并重置', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /双曲线焦点—准线距离比动画/ });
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
  await expect(eccentricity(page)).toHaveValue('1.75');
  await expect(page.getByRole('button', { name: '水平实轴' })).toHaveAttribute('aria-pressed', 'true');
  await expect(progress(page)).toHaveValue('0');
});
