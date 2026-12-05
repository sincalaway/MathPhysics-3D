import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-two-fair-coin-heads-binomial';
async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 140; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('二项分布动画区域不可由键盘到达');
}

test('主题标题、来源边界和草稿状态可见', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '两次独立公平抛硬币正面次数的离散概率分布', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.locator('.topic-title-row p')).toContainText('Ω={HH,HT,TH,TT}');
  await expect(page.getByText('OpenStax Introductory Statistics 2e · 4.3 Binomial Distribution')).toBeVisible();
});

test('X=0、1、2 计数与概率分别为1、2、1及1/4、1/2、1/4', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('two-coin-heads-stage');
  await expect(stage.locator('g[data-distribution-value]')).toHaveCount(3);
  for (const [value, count, probability] of [[0, 1, '1/4'], [1, 2, '1/2'], [2, 1, '1/4']] as const) {
    const group = stage.locator(`g[data-distribution-value="${value}"]`);
    await expect(group).toHaveAttribute('data-favorable-count', String(count));
    await expect(group).toHaveAttribute('data-probability', probability);
  }
  await expect(stage).toContainText('计数 1、2、1');
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('P(X=k)=C(2,k)(1/2)^2'));
});

test('进度、键盘横向查看、播放重置与练习均可用', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const stage = page.getByTestId('two-coin-heads-stage');
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-current-value', '0');
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-current-value', '2');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(stage).toHaveAttribute('data-current-value', '0');
  const answer = page.getByRole('textbox', { name: '练习答案' });
  await answer.fill('1/4');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});

test('320px 窄屏无页面级溢出且动画舞台可聚焦和横向滚动', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /两次公平抛硬币正面次数分布动画/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});
