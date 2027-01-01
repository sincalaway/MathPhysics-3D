import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-fraction-subtraction-same-denominator';
const title = '同分母分数减法：从相同大小的份数中取走';

test('首页可进入同分母分数减法草稿并显示主题总数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-fraction-subtraction-same-denominator$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认模型显示同分母相减并分步说明取走份数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByTestId('fraction-subtraction-same-denominator-stage')).toContainText('第 1 步');
  await expect(page.getByTestId('fraction-subtraction-same-denominator-formula')).toContainText('起始 7/8；减去 2/8；分母保持为 8');

  const progress = page.getByRole('slider', { name: '讲解进度' });
  await progress.fill('0.5');
  await expect(page.getByTestId('fraction-subtraction-same-denominator-stage')).toContainText('从 b=7 份中标出要减去的 a=2 份');
  await progress.press('End');
  await expect(page.getByTestId('fraction-subtraction-same-denominator-stage')).toContainText('第 3 步');
  await expect(page.getByTestId('fraction-subtraction-same-denominator-formula')).toContainText('7/8 − 2/8 = 5/8');
  await expect(page.getByText('分母相同表示每一份大小相同')).toBeVisible();
});

test('参数联动、a>b 无效状态恢复以及 n 和分子端点正确', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);

  const denominator = page.getByRole('slider', { name: '分母 n', exact: true });
  const subtrahend = page.getByRole('slider', { name: '减去部分分子 a', exact: true });
  const minuend = page.getByRole('slider', { name: '起始部分分子 b', exact: true });
  const progress = page.getByRole('slider', { name: '讲解进度' });
  const play = page.getByRole('button', { name: '播放动画' });

  await denominator.fill('10');
  await subtrahend.fill('4');
  await minuend.fill('7');
  await progress.press('End');
  await expect(page.getByTestId('fraction-subtraction-same-denominator-formula')).toContainText('7/10 − 4/10 = 3/10');

  await subtrahend.fill('8');
  await minuend.fill('5');
  await expect(page.getByText(/参数不合法：需要 n 在 2 到 12 之间.*0≤a≤b≤n/)).toBeVisible();
  await expect(play).toBeDisabled();
  await expect(page.getByTestId('fraction-subtraction-same-denominator-formula')).toHaveCount(0);

  await subtrahend.fill('0');
  await minuend.fill('0');
  await expect(play).toBeEnabled();
  await progress.press('End');
  await expect(page.getByTestId('fraction-subtraction-same-denominator-formula')).toContainText('0/10 − 0/10 = 0/10');

  await denominator.fill('2');
  await subtrahend.fill('0');
  await minuend.fill('2');
  await expect(page.getByTestId('fraction-subtraction-same-denominator-formula')).toContainText('2/2 − 0/2 = 2/2');
  await denominator.fill('12');
  await subtrahend.fill('12');
  await minuend.fill('12');
  await expect(page.getByTestId('fraction-subtraction-same-denominator-formula')).toContainText('12/12 − 12/12 = 0/12');
});

test('320px 窄屏可横向查看示意、提交练习并刷新深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const diagram = page.getByTestId('fraction-subtraction-same-denominator-scroll');
  await diagram.focus();
  await diagram.press('ArrowRight');
  await expect.poll(() => diagram.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  const answer = page.getByRole('textbox', { name: '练习答案' }).first();
  await answer.fill('5/8');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  await page.reload();
  await expect(page).toHaveURL(new RegExp(`${topicPath}$`));
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByTestId('fraction-subtraction-same-denominator-formula')).toContainText('起始 7/8；减去 2/8；分母保持为 8');
});
