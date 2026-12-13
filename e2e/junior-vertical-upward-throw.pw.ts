import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const title = '竖直上抛：速度变化与最大高度';
const topicPath = '/#/topic/junior-vertical-upward-throw';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('vertical-throw-readout');
const progress = (page: import('@playwright/test').Page) => page.getByRole('slider', { name: '动画进度' });

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页主题数更新，并可从初中物理目录打开保留草稿标记的新上抛主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-vertical-upward-throw$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('上升阶段读数与最高点边界正确，且最高点加速度仍向下', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(readout(page)).toContainText('0 m/s');
  await expect(readout(page)).toContainText('−9.8 m/s²');
  await expect(page.getByTestId('vertical-throw-status')).toContainText('最高点速度为零，但重力加速度仍向下');
  await expect(page.getByTestId('vertical-throw-step')).toContainText('讲解步骤 1/4');

  await progress(page).press('End');
  await expect(readout(page)).toContainText('2.04 s');
  await expect(readout(page)).toContainText('20.41 m');
  await expect(readout(page)).toContainText('0 m/s');
  await expect(page.getByTestId('vertical-throw-step')).toContainText('讲解步骤 4/4');
  await expect(page.getByTestId('vertical-throw-svg')).toHaveAttribute('aria-label', /已到最高点，速度为零，加速度仍向下/);
  await expect(page.getByTestId('vertical-throw-velocity-arrow')).toHaveCount(0);
  const gravityArrow = page.getByTestId('vertical-throw-gravity-arrow');
  expect(Number(await gravityArrow.getAttribute('y2'))).toBeGreaterThan(Number(await gravityArrow.getAttribute('y1')));
});

test('320px 窄屏、参数联动、练习和深链刷新保持可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expectNoPageOverflow(page, 320);
  await expect(page.getByTestId('vertical-throw-status')).toContainText('不模拟下降');

  const speed = page.getByRole('slider', { name: '向上初速度 v₀' });
  await speed.press('End');
  await expect(speed).toHaveValue('30');
  await expect(readout(page)).toContainText('最高点高度');
  await progress(page).press('End');
  await expect(readout(page)).toContainText('0 m/s');

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['20', '1.5', '29.39'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);

  await speed.press('Home');
  await progress(page).press('End');
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-vertical-upward-throw$/);
  await expect(speed).toHaveValue('20');
  await expect(readout(page)).toContainText('20.41 m');
  await expectNoPageOverflow(page, 320);
});
