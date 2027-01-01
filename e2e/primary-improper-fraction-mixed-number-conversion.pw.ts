import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-improper-fraction-mixed-number-conversion';
const title = '假分数与带分数互化：按分母成组';

test('首页可进入互化专题并显示更新后的主题数量', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-improper-fraction-mixed-number-conversion$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认 8/5 按五个一组分成 1 组和 3 份，再显示 1 3/5', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  const progress = page.getByRole('slider', { name: '动画进度' });
  await expect(page.getByTestId('improper-fraction-mixed-number-stage')).toContainText('第 1 步');
  await expect(page.getByTestId('improper-fraction-mixed-number-whole-group')).toHaveCount(1);
  await progress.fill('0.5');
  await expect(page.getByTestId('improper-fraction-mixed-number-stage')).toContainText('第 2 步');
  await expect(page.getByTestId('improper-fraction-mixed-number-remainder-piece')).toHaveCount(3);
  await progress.press('End');
  await expect(page.getByTestId('improper-fraction-mixed-number-formula')).toHaveText('8/5 = 1 3/5');
  await expect(page.getByTestId('improper-fraction-mixed-number-result')).toContainText('假分数 → 带分数');
});

test('反向 2 2/7=16/7，保留原分母且按不同模式显示相应输入', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await page.getByRole('button', { name: '带分数转假分数' }).click();
  const whole = page.getByRole('slider', { name: '整数部分 k' });
  const denominator = page.getByRole('slider', { name: '分母 q' });
  const remainder = page.getByRole('slider', { name: '剩余份数 r' });
  await whole.fill('2');
  await denominator.fill('7');
  await remainder.fill('2');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('improper-fraction-mixed-number-formula')).toHaveText('2 2/7 = 16/7');
  await expect(page.getByRole('slider', { name: '假分数分子 p' })).toHaveCount(0);
  await page.getByRole('button', { name: '假分数转带分数' }).click();
  await expect(page.getByRole('slider', { name: '假分数分子 p' })).toBeVisible();
  await expect(page.getByRole('slider', { name: '整数部分 k' })).toHaveCount(0);
});

test('整除边界 12/4 只显示整数 3，不生成零余数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await page.getByRole('slider', { name: '分母 q' }).fill('4');
  await page.getByRole('slider', { name: '假分数分子 p' }).fill('12');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('improper-fraction-mixed-number-formula')).toHaveText('12/4 = 3');
  await expect(page.getByTestId('improper-fraction-mixed-number-remainder-piece')).toHaveCount(0);
  await expect(page.getByTestId('improper-fraction-mixed-number-svg')).toContainText('不写 0/q');
});

test('320px 窄屏可用方向键横移并提交练习', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByTestId('improper-fraction-mixed-number-scroll');
  const stageSize = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(stageSize.scrollWidth).toBeGreaterThan(stageSize.clientWidth);
  await stage.focus();
  await stage.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  const answer = page.getByRole('textbox', { name: '练习答案' }).first();
  await answer.fill('1 3/5');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  await page.reload();
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('无效参数显示边界提示并隐藏等式结果', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await page.getByRole('slider', { name: '分母 q' }).fill('12');
  await expect(page.getByTestId('improper-fraction-mixed-number-error')).toContainText('分子为分母到 5×分母−1');
  await expect(page.getByTestId('improper-fraction-mixed-number-formula')).toContainText('等式暂不显示');

  await page.getByRole('button', { name: '带分数转假分数' }).click();
  await page.getByRole('slider', { name: '分母 q' }).fill('5');
  await page.getByRole('slider', { name: '剩余份数 r' }).fill('5');
  await expect(page.getByTestId('improper-fraction-mixed-number-error')).toContainText('余数为 0 到分母−1');
  await expect(page.getByTestId('improper-fraction-mixed-number-formula')).toContainText('等式暂不显示');
});
