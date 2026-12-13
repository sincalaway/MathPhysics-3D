import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-die-union-probability';
const readout = (page: Page) => page.locator('.fair-die-union-readout');

async function choosePreset(page: Page, label: string): Promise<void> {
  await page.getByRole('button', { name: label, exact: true }).click();
}

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('公平六面骰事件并集动画区域不可达');
}

test('首页总数为 124、包含 40 条高中数学，主题可打开且标为草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');

  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '两事件的并与概率加法', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认预设为互斥但非互补，正确展示 A、B、交集和并集概率', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(readout(page)).toContainText('事件 A（3 个）');
  await expect(readout(page)).toContainText('{2, 4, 6}');
  await expect(readout(page)).toContainText('事件 B（1 个）');
  await expect(readout(page)).toContainText('{3}');
  await expect(readout(page)).toContainText('交集 A∩B（0 个）');
  await expect(readout(page)).toContainText('P(A∩B) = 0/6 = 0/1');
  await expect(readout(page)).toContainText('并集 A∪B（4 个）');
  await expect(readout(page)).toContainText('P(A∪B) = 4/6 = 2/3');
  await expect(page.locator('.fair-die-union-stage')).toHaveAttribute('data-preset', '0');
  await expect(page.getByRole('img', { name: /A 与 B 互斥，可简化为 P\(A∪B\)=P\(A\)\+P\(B\)/ })).toBeVisible();
});

test('预设 1 是互补事件，预设 2 扣除交集重复，预设 3 为空事件', async ({ page }) => {
  await page.goto(topicUrl);

  await choosePreset(page, '1：A={2,4,6}，B={1,3,5}（互补且互斥）');
  await expect(readout(page)).toContainText('交集 A∩B（0 个）{}');
  await expect(readout(page)).toContainText('并集 A∪B（6 个）{1, 2, 3, 4, 5, 6}');
  await expect(readout(page)).toContainText('P(A∪B) = 6/6 = 1/1');
  await expect(page.locator('.fair-die-union-stage')).toHaveAttribute('data-preset', '1');

  await choosePreset(page, '2：A={2,4,6}，B={4,5,6}（交集={4,6}）');
  await expect(readout(page)).toContainText('交集 A∩B（2 个）');
  await expect(readout(page)).toContainText('{4, 6}');
  await expect(readout(page)).toContainText('P(A∪B) = 4/6 = 2/3');
  await expect(page.getByRole('img', { name: /A 与 B 不互斥，不能省略交集项/ })).toBeVisible();
  await expect(page.locator('g[data-category="intersection"]')).toHaveCount(2);

  await choosePreset(page, '3：A=∅，B={1}（互斥）');
  await expect(readout(page)).toContainText('事件 A（0 个）{}');
  await expect(readout(page)).toContainText('交集 A∩B（0 个）{}');
  await expect(readout(page)).toContainText('并集 A∪B（1 个）{1}');
  await expect(readout(page)).toContainText('P(A∪B) = 1/6 = 1/6');
});

test('播放、暂停、重置和进度控制均有效', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const illustration = page.getByRole('img', { name: /事件并集与加法法则/ });

  await progress.fill('0');
  await expect(illustration).toHaveAttribute('aria-label', expect.stringContaining('当前进度正在核查结果 1'));
  await progress.fill('1');
  await expect(illustration).toHaveAttribute('aria-label', expect.stringContaining('当前进度正在核查结果 6'));

  await choosePreset(page, '2：A={2,4,6}，B={4,5,6}（交集={4,6}）');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();

  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.locator('.fair-die-union-stage')).toHaveAttribute('data-preset', '0');
  await expect(progress).toHaveValue('0');
});

test('320px 窄屏无页面溢出，动画区可键盘聚焦并横向滚动', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: /公平六面骰事件并集动画/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});

test('练习使用交集公式得到最简答案 2/3', async ({ page }) => {
  await page.goto(topicUrl);
  const answer = page.getByRole('textbox', { name: '练习答案' });
  await answer.fill('2/3');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});
