import { expect, test } from '@playwright/test';

const homeUrl = '/#/';
const topicUrl = '/#/topic/senior-geometric-sequence';
const title = '等比数列通项与增长/衰减';

test('首页入口草稿可进入等比数列详情', async ({ page }) => {
  await page.goto(homeUrl);
  const entry = page.locator('.primary-launch-links a[href="#/topic/senior-geometric-sequence"]').first();
  await expect(entry).toBeVisible();
  await expect(entry).toContainText(title);
  await entry.click();
  await expect(page).toHaveURL(/#\/topic\/senior-geometric-sequence$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText(/本专题只讨论通项与有限项可视化/)).toBeVisible();
});

test('首项、公比 0.5/1/3 和 n=1/8 会同步更新', async ({ page }) => {
  await page.goto(topicUrl);
  const firstTerm = page.getByRole('slider', { name: '首项 a₁' });
  const ratio = page.getByRole('slider', { name: '公比 r' });
  const count = page.getByRole('slider', { name: '项数 n' });
  await firstTerm.press('End');
  await ratio.press('Home');
  await count.press('Home');
  await expect(page.getByText('a₁ = 8 × 0.5^0 = 8')).toBeVisible();
  await expect(page.getByText('r = 0.5（衰减）')).toBeVisible();
  await expect(page.getByText('n = 1…1（正整数项号）')).toBeVisible();
  await ratio.press('End');
  await count.press('End');
  await expect(page.getByText('r = 3（增长）')).toBeVisible();
  await expect(page.getByText('n = 1…8（正整数项号）')).toBeVisible();
  await ratio.press('ArrowLeft');
  await ratio.press('ArrowLeft');
  await ratio.press('ArrowLeft');
  await ratio.press('ArrowLeft');
  await expect(page.getByText('r = 1（恒定）')).toBeVisible();
});

test('进度 0、中点和 1 分别高亮并同步当前项值', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const stage = page.getByRole('region', { name: /等比数列柱状图/ });
  await progress.fill('0');
  await expect(stage.locator('.senior-sequence-bar.is-current')).toHaveCount(1);
  await expect(stage.locator('.senior-sequence-bar').nth(0)).toHaveClass(/is-current/);
  await expect(page.getByText('a₁ = 3 × 2^0 = 3')).toBeVisible();
  await progress.fill('0.5');
  await expect(stage.locator('.senior-sequence-bar').nth(3)).toHaveClass(/is-current/);
  await expect(page.getByText('a₄ = 3 × 2^3 = 24')).toBeVisible();
  await progress.fill('1');
  await expect(stage.locator('.senior-sequence-bar').nth(5)).toHaveClass(/is-current/);
  await expect(page.getByText('a₆ = 3 × 2^5 = 96')).toBeVisible();
  await expect(page.getByRole('img', { name: /第 6 项为 96/ })).toBeVisible();
});

test('重置按钮恢复默认参数和零进度', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('slider', { name: '首项 a₁' }).press('End');
  await page.getByRole('slider', { name: '公比 r' }).press('Home');
  await page.getByRole('slider', { name: '项数 n' }).press('End');
  await page.getByRole('slider', { name: '动画进度' }).fill('1');
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByText('a₁ = 3 × 2^0 = 3')).toBeVisible();
  await expect(page.getByText('n = 1…6（正整数项号）')).toBeVisible();
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
});

test('320/390 视口保持页面无溢出且可用键盘横移动画区', async ({ page }) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto(topicUrl);
    await expect.poll(() => page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
    const stage = page.getByRole('region', { name: /等比数列柱状图/ });
    await stage.focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  }
});
