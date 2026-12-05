import { expect, test } from '@playwright/test';

const topicUrl = '/#/topic/senior-three-fair-coin-heads-expected-value';

test('主题标题、来源与草稿状态可见', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '三次独立公平抛硬币正面次数的理论期望值', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('OpenStax Introductory Statistics 2e · 4.2 Mean or Expected Value and Standard Deviation')).toBeVisible();
  await expect(page.getByText('OpenStax Introductory Statistics 2e · 4.3 Binomial Distribution')).toBeVisible();
});

test('四组概率和加权项逐项得到 12/8=3/2=1.5', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('three-coin-expectation-stage');
  await expect(stage.locator('g[data-expectation-heads]')).toHaveCount(4);
  for (const [heads, count, probability, contribution, cumulative] of [
    ['0', '1', '1/8', '0', '0'],
    ['1', '3', '3/8', '3/8', '3/8'],
    ['2', '3', '3/8', '3/4', '9/8'],
    ['3', '1', '1/8', '3/8', '3/2'],
  ]) {
    const group = stage.locator(`g[data-expectation-heads="${heads}"]`);
    await expect(group).toHaveAttribute('data-favorable-count', count);
    await expect(group).toHaveAttribute('data-probability', probability);
    await expect(group).toHaveAttribute('data-expectation-contribution', contribution);
    await expect(group).toHaveAttribute('data-cumulative-contribution', cumulative);
  }
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('12/8=3/2=1.5 次'));
  await expect(stage).toContainText('E(X) = 12/8 = 3/2 = 1.5');
  await expect(stage).toContainText('μ=np=3 × 1/2 = 3/2');
});

test('进度、播放暂停重置与期望值练习可用', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const stage = page.getByTestId('three-coin-expectation-stage');
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-completed-contribution-count', '4');
  await expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '12');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await page.getByRole('textbox', { name: '练习答案' }).fill('3/2');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});

test('320px 窄屏无页面级溢出且动画舞台可横向滚动', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /三次公平抛硬币正面次数期望值动画/ });
  await stage.focus();
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});
