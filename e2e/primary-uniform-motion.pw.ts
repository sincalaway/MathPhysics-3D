import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/uniform-motion';
const title = '路程、速度与时间：匀速直线运动';
const parameter = (page: import('@playwright/test').Page, key: string) =>
  page.locator(`#parameter-${key}`);
const readouts = (page: import('@playwright/test').Page) =>
  page.locator('.motion-readouts');

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页最新计数、草稿主题、KaTeX 与原 Hash 深链可恢复', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await expect(page.locator('.scope-note')).toContainText('0 条工程演示');

  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/uniform-motion$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const formula = page.locator('.formula-card .formula');
  await expect(formula.locator('.katex-html')).toBeVisible();
  await expect(formula.locator('.katex-error')).toHaveCount(0);

  await page.goto('/MathPhysics-3D/topic/uniform-motion');
  await expect(page).toHaveURL(/#\/topic\/uniform-motion$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/uniform-motion$/);
  await expect(parameter(page, 'speed')).toHaveValue('6');
  await expect(parameter(page, 'duration')).toHaveValue('6');
});

test('参数范围、进度拖动、speed=0 零距离与播放暂停重置', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);

  const speed = parameter(page, 'speed');
  const duration = parameter(page, 'duration');
  const progress = page.getByRole('slider', { name: '动画进度' });
  await expect(speed).toHaveAttribute('min', '0');
  await expect(speed).toHaveAttribute('max', '12');
  await expect(duration).toHaveAttribute('min', '1');
  await expect(duration).toHaveAttribute('max', '10');
  await expect(speed).toHaveValue('6');
  await expect(duration).toHaveValue('6');
  await expect(readouts(page)).toBeVisible();

  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(readouts(page)).toBeVisible();
  await speed.fill('8');
  await duration.fill('4');
  await expect(speed).toHaveValue('8');
  await expect(duration).toHaveValue('4');
  await expect(readouts(page)).toContainText('8 m/s');
  await expect(readouts(page)).toContainText('32 m');

  await speed.fill('0');
  await progress.press('End');
  await expect(readouts(page)).toContainText('0 m');
  await expect(page.locator('.motion-end')).toContainText('0');
  await expect(page.locator('.motion-car')).toHaveAttribute('style', 'left: 0%;');
  await expect(page.locator('.motion-inference')).toContainText('0/0，时间不唯一');

  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await expect(page.getByText('准备就绪')).toBeVisible();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(speed).toHaveValue('6');
  await expect(duration).toHaveValue('6');
});

test('320/390px 无页面级溢出、三道练习含错答后全部答对并刷新深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  await answers.nth(0).fill('错误');
  await page.getByRole('button', { name: '检查答案' }).nth(0).click();
  await expect(page.getByText('再想一想')).toBeVisible();
  for (const [index, answer] of ['36', '5', '6'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.setViewportSize({ width: 390, height: 844 });
  await expectNoPageOverflow(page, 390);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/uniform-motion$/);
  await expect(parameter(page, 'speed')).toHaveValue('6');
  await expect(parameter(page, 'duration')).toHaveValue('6');
  await expectNoPageOverflow(page, 390);
});
