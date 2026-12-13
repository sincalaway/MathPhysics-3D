import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-die-variance-standard-deviation';
const readout = (page: Page) => page.locator('.fair-die-variance-readout');

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 141; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('公平骰方差标准差动画区域不可达');
}

test('首页统计更新为 124 条主题和 40 条高中数学，新主题标为草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '离散随机变量的方差与标准差：公平六面骰', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math', { name: /operatorname.*Var/ })).toBeVisible();
});

test('六个结果逐项显示平方偏差贡献、理论方差和标准差单位', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('fair-die-variance-stage');
  await expect(stage.locator('g[data-outcome]')).toHaveCount(6);
  for (const [face, contribution] of [[1, '25/24'], [2, '9/24'], [3, '1/24'], [4, '1/24'], [5, '9/24'], [6, '25/24']] as const) {
    const outcome = stage.locator(`g[data-outcome="${face}"]`);
    await expect(outcome).toContainText(`P(X=x) = 1/6`);
    await expect(outcome).toContainText(')²');
    await expect(outcome).toContainText(`= ${contribution}`);
  }
  await expect(readout(page)).toContainText('完整为 35/12 ≈ 2.9167');
  await expect(readout(page)).toContainText('σ = √(35/12) ≈ 1.7078 点数');
  await expect(page.locator('.senior-animation-note')).toContainText('不模拟随机投掷');
  await expect(page.getByText(/不使用正态分布或 68% 规则/)).toBeVisible();
});

test('Home 与 End 控制平方偏差累计，末端读数保持标准差', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const stage = page.getByTestId('fair-die-variance-stage');
  const visual = page.getByRole('img', { name: /公平六面骰一次结果的理论方差与标准差/ });
  await progress.focus();
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-current-count', '0');
  await expect(stage.locator('g[data-completed="true"]')).toHaveCount(0);
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('累计方差为 0/24 = 0 点数²'));
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-current-count', '6');
  await expect(stage.locator('g[data-completed="true"]')).toHaveCount(6);
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('累计方差为 70/24 = 2.9166666666666665 点数²'));
  await expect(readout(page)).toContainText('σ = √(35/12) ≈ 1.7078 点数');
});

test('320px 窄屏无页面级横溢出，动画舞台可键盘横向滚动', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /公平六面骰方差与标准差动画/ });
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

test('播放暂停与重置可用，练习回答理论方差而非样本估计', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
  const answer = page.getByRole('textbox', { name: '练习答案' });
  await answer.fill('35/12');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});
