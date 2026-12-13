import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-independent-events-coin-tosses';
const readout = (page: Page) => page.locator('.independent-coin-readout');

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 141; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('独立事件硬币投掷动画区域不可达');
}

test('首页统计为 124 条主题和 40 条高中数学，独立事件主题可打开且标为草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '两次公平硬币投掷中的独立事件', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math', { name: /P\(A\\cap B\)/ })).toBeVisible();
});

test('显示四个等可能有序结果以及 A、B、交集的正确成员', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('independent-coin-stage');
  await expect(stage.locator('g[data-outcome]')).toHaveCount(4);
  await expect(stage.locator('g[data-in-a="true"]')).toHaveCount(2);
  await expect(stage.locator('g[data-in-b="true"]')).toHaveCount(2);
  await expect(stage.locator('g[data-intersection="true"]')).toHaveCount(1);
  await expect(stage.locator('g[data-outcome="HH"]')).toHaveAttribute('data-intersection', 'true');
  await expect(stage.locator('g[data-outcome="HT"]')).toHaveAttribute('data-in-a', 'true');
  await expect(stage.locator('g[data-outcome="TH"]')).toHaveAttribute('data-in-b', 'true');
  await expect(stage.locator('g[data-outcome="TT"]')).toHaveAttribute('data-in-a', 'false');
  await expect(readout(page)).toContainText('P(A) = 2/4 = 1/2');
  await expect(readout(page)).toContainText('P(B) = 2/4 = 1/2');
  await expect(readout(page)).toContainText('P(A∩B) = 1/4');
});

test('乘法判据与条件概率一致，并清楚标明公平独立模型是假设', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(readout(page)).toContainText('1/2 × 1/2 = 1/4');
  await expect(readout(page)).toContainText('与 P(A∩B) 相等');
  await expect(page.getByRole('img', { name: /P\(B\|A\)=1\/2/ })).toBeVisible();
  await expect(page.getByText(/公平性与两次投掷相互独立是前提/)).toBeVisible();
  await expect(page.getByText(/不测量或验证这些因素/)).toBeVisible();
});

test('Home 与 End 只切换结果高亮，独立性等式和读数保持不变', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const stage = page.getByTestId('independent-coin-stage');
  const visual = page.getByRole('img', { name: /两次相互独立的公平硬币投掷/ });
  await progress.focus();
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-current-outcome', 'HH');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('当前浏览结果 HH'));
  await expect(stage.locator('g[data-outcome="HH"] rect')).toHaveAttribute('stroke', '#ffffff');
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-current-outcome', 'TT');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('当前浏览结果 TT'));
  await expect(stage.locator('g[data-outcome="TT"] rect')).toHaveAttribute('stroke', '#ffffff');
  await expect(readout(page)).toContainText('1/2 × 1/2 = 1/4');
});

test('320px 窄屏无页面级横溢出，动画区可聚焦并使用方向键横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /两次公平硬币投掷的独立事件动画/ });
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

test('动画播放暂停、重置可用，练习接受条件概率答案 1/2', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
  const answer = page.getByRole('textbox', { name: '练习答案' });
  await answer.fill('1/2');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});
