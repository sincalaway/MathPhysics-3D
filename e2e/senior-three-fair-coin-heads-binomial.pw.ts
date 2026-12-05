import { expect, test } from '@playwright/test';

const topicUrl = '/#/topic/senior-three-fair-coin-heads-binomial';

test('主题标题、来源与草稿状态可见', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '三次独立公平抛硬币正面次数的离散概率分布', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('OpenStax Introductory Statistics 2e · 4.3 Binomial Distribution')).toBeVisible();
});

test('X=0、1、2、3 计数与概率分别为1、3、3、1及1/8、3/8、3/8、1/8', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('three-coin-heads-stage');
  await expect(stage.locator('g[data-distribution-value]')).toHaveCount(4);
  for (const [value, count, probability] of [[0, 1, '1/8'], [1, 3, '3/8'], [2, 3, '3/8'], [3, 1, '1/8']] as const) {
    const group = stage.locator(`g[data-distribution-value="${value}"]`);
    await expect(group).toHaveAttribute('data-favorable-count', String(count));
    await expect(group).toHaveAttribute('data-probability', probability);
  }
  await expect(stage).toContainText('计数 1、3、3、1');
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('P(X=k)=C(3,k)(1/2)^3'));
  // 尤其检查 1/8 的矮柱，结果、计数不能挤到横轴标签上。
  for (const value of [0, 1, 2, 3]) {
    const labels = stage.locator(`g[data-distribution-value="${value}"] text`);
    const axis = await labels.nth(0).boundingBox();
    const members = await labels.nth(2).boundingBox();
    const count = await labels.nth(3).boundingBox();
    expect(axis).not.toBeNull();
    expect(members).not.toBeNull();
    expect(count).not.toBeNull();
    expect(axis!.y + axis!.height).toBeLessThanOrEqual(members!.y);
    expect(members!.y + members!.height).toBeLessThanOrEqual(count!.y);
  }
});

test('进度、播放重置与练习均可用', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const stage = page.getByTestId('three-coin-heads-stage');
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-current-value', '0');
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-current-value', '3');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await page.getByRole('textbox', { name: '练习答案' }).fill('1/8');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});

test('320px 窄屏无页面级溢出且动画舞台可横向滚动', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /三次公平抛硬币正面次数分布动画/ });
  await stage.focus();
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});
