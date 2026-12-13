import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-parabola-standard-form';
const readout = (page: Page) => page.locator('.parabola-standard-readout');

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('抛物线动画区域不可达');
}

test('首页计数更新到 96 条且能进入抛物线标准方程草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '抛物线标准方程与焦点', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认水平向右显示 y²=12x、焦点准线和等距定义', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(readout(page)).toContainText('y² = 12x');
  await expect(readout(page)).toContainText('F=(3,0)；x=−3');
  await page.getByRole('slider', { name: '动画进度' }).fill('0.5');
  await expect(readout(page)).toContainText('P=(0,0)；t=0');
  await expect(readout(page)).toContainText('PF=3；到准线=3');
  await expect(page.getByRole('img', { name: /水平向右.*焦点 F=\(3,0\)/ })).toBeVisible();
});

test('切换竖直向上后更新标准式、焦点和准线', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '竖直向上' }).click();
  await expect(readout(page)).toContainText('x² = 12y');
  await expect(readout(page)).toContainText('F=(0,3)；y=−3');
  await expect(page.getByRole('img', { name: /竖直向上.*x² = 12y/ })).toBeVisible();
});

test('极端 p=5 仍显示焦点与准线，播放和重置可用', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('slider', { name: '顶点到焦点距离 p' }).fill('5');
  await expect(readout(page)).toContainText('F=(5,0)；x=−5');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByRole('slider', { name: '顶点到焦点距离 p' })).toHaveValue('3');
});

test('320px 窄屏无页面横溢出且动画区域可键盘横移', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /抛物线标准方程与焦点动画/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});

test('焦点坐标练习可在移动端输入并核对答案', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  const answer = page.getByRole('textbox', { name: '练习答案' });
  await expect(answer).toHaveAttribute('inputmode', 'text');
  await answer.fill('（05）');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('再想一想')).toBeVisible();
  await answer.fill('（0，5）');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});
