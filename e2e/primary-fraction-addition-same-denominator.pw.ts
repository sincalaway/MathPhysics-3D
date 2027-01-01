import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-fraction-addition-same-denominator';
const title = '同分母分数加法：合并相同大小的份数';

test('首页可进入同分母分数加法草稿并显示更新后的主题总数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-fraction-addition-same-denominator$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认同分母分数按分子相加并保留不约分格式', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByTestId('fraction-addition-same-denominator-formula')).toContainText('同一整体的每份大小相同：3/8 与 2/8');
  await expect(page.getByTestId('fraction-addition-same-denominator-stage')).toContainText('第 1 步');

  const progress = page.getByRole('slider', { name: '讲解进度' });
  await progress.press('End');
  await expect(page.getByTestId('fraction-addition-same-denominator-stage')).toContainText('第 3 步');
  await expect(page.getByTestId('fraction-addition-same-denominator-formula')).toContainText('3/8 + 2/8 = 5/8');
  await expect(page.getByText('分母相同表示每一份大小相同')).toBeVisible();
});

test('外层参数滑块同步结果，非法合计不可播放且恢复后支持端点', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);

  const denominator = page.getByRole('slider', { name: '分母 n', exact: true });
  const numeratorA = page.getByRole('slider', { name: '第一部分分子 a', exact: true });
  const numeratorB = page.getByRole('slider', { name: '第二部分分子 b', exact: true });
  const progress = page.getByRole('slider', { name: '讲解进度' });
  const play = page.getByRole('button', { name: '播放动画' });

  await denominator.fill('10');
  await numeratorA.fill('4');
  await numeratorB.fill('3');
  await progress.press('End');
  await expect(page.getByTestId('fraction-addition-same-denominator-formula')).toContainText('4/10 + 3/10 = 7/10');
  await progress.press('Home');
  await expect(page.getByTestId('fraction-addition-same-denominator-stage')).toContainText('同一个整体平均分成 n=10 份');
  await progress.fill('0.5');
  await expect(page.getByTestId('fraction-addition-same-denominator-stage')).toContainText('标出 a=4 份和 b=3 份');
  await expect(page.getByTestId('fraction-addition-same-denominator-live-status')).toContainText('第 2 步。参数合法。');
  await progress.press('End');

  await play.click();
  await numeratorA.fill('8');
  await numeratorB.fill('5');
  await expect(page.getByText('参数不合法：需要 n 在 2 到 12 之间，a、b 为非负整数，且 a+b≤n。请调整参数后再显示结果。')).toBeVisible();
  await expect(play).toBeDisabled();
  await expect(page.getByTestId('fraction-addition-same-denominator-formula')).toHaveCount(0);

  await numeratorA.fill('0');
  await numeratorB.fill('0');
  await expect(play).toBeEnabled();
  await progress.press('End');
  await expect(page.getByTestId('fraction-addition-same-denominator-formula')).toContainText('0/10 + 0/10 = 0/10');

  await numeratorA.fill('10');
  await expect(page.getByTestId('fraction-addition-same-denominator-formula')).toContainText('10/10 + 0/10 = 10/10');
});

test('320px 窄屏可查看动画并完成不约分练习', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const diagram = page.getByTestId('fraction-addition-same-denominator-scroll');
  await diagram.focus();
  await diagram.press('ArrowRight');
  await expect.poll(() => diagram.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  const answer = page.getByRole('textbox', { name: '练习答案' }).first();
  await answer.fill('5/8');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
