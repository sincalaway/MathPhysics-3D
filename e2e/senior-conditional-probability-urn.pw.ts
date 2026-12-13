import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-conditional-probability-urn';
const readout = (page: Page) => page.locator('.conditional-probability-readout');

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 141; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('无放回抽球条件概率动画区域不可达');
}

test('首页统计为 124 条主题和 40 条高中数学，能打开条件概率草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '无放回抽球的条件概率', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math', { name: /P\(B\\mid A\)/ })).toBeVisible();
});

test('默认首红条件将 20 个等可能结果缩为 12 个，其中 6 个首红次蓝', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('conditional-probability-stage');
  const visual = page.getByRole('img', { name: /无放回抽球的条件概率/ });
  await expect(stage).toHaveAttribute('data-given-first-color', 'red');
  await expect(stage.locator('g[data-outcome]')).toHaveCount(20);
  await expect(stage.locator('g[data-conditioned="true"]')).toHaveCount(12);
  await expect(stage.locator('g[data-success="true"]')).toHaveCount(6);
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('P(B|A)=6/12 = 1/2'));
  await expect(readout(page)).toContainText('20 个有序结果');
  await expect(readout(page)).toContainText('P(A) = 12/20 = 3/5');
  await expect(readout(page)).toContainText('P(A∩B) = 6/20 = 3/10');
  await expect(readout(page)).toContainText('6/12 = 1/2');
});

test('条件切换到首蓝后重新缩小样本空间，概率更新为 2/8=1/4', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('conditional-probability-stage');
  await page.getByRole('button', { name: '蓝球', exact: true }).click();
  await expect(stage).toHaveAttribute('data-given-first-color', 'blue');
  await expect(stage.locator('g[data-conditioned="true"]')).toHaveCount(8);
  await expect(stage.locator('g[data-success="true"]')).toHaveCount(2);
  await expect(readout(page)).toContainText('P(A) = 8/20 = 2/5');
  await expect(readout(page)).toContainText('P(A∩B) = 2/20 = 1/10');
  await expect(readout(page)).toContainText('2/8 = 1/4');
  const redChoice = page.getByRole('button', { name: '红球', exact: true });
  await redChoice.focus();
  await page.keyboard.press('Space');
  await expect(redChoice).toHaveAttribute('aria-pressed', 'true');
  await expect(stage).toHaveAttribute('data-given-first-color', 'red');
});

test('320px 窄屏无页面级横溢出，动画区可双向键盘横移并保持可见焦点', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 820 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '无放回抽球的条件概率', level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /无放回抽球条件概率动画/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  await expect(stage).toHaveCSS('outline-style', 'solid');
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
});

test('进度 Home 与 End 高亮首尾有序结果，条件概率读数不变', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const stage = page.getByTestId('conditional-probability-stage');
  const visual = page.getByRole('img', { name: /无放回抽球的条件概率/ });
  await progress.focus();
  await progress.press('Home');
  await expect(progress).toHaveValue('0');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('当前浏览结果 红1 后 红2'));
  await expect(stage.locator('g[data-outcome="R1-R2"] rect')).toHaveAttribute('stroke', '#ffffff');
  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('当前浏览结果 蓝2 后 蓝1'));
  await expect(stage.locator('g[data-outcome="B2-B1"] rect')).toHaveAttribute('stroke', '#ffffff');
  await expect(readout(page)).toContainText('6/12 = 1/2');
});
