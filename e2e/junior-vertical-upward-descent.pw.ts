import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const title = '竖直上抛：最高点返回抛出高度';
const topicPath = '/#/topic/junior-vertical-upward-descent';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('vertical-descent-readout');
const progress = (page: import('@playwright/test').Page) => page.getByRole('slider', { name: '动画进度' });

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页显示 112 条知识点和 44 项初中物理，可从目录进入独立的下降草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-vertical-upward-descent$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('最高点、下降中点与返回抛出高度的读数和有符号速度正确', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(readout(page)).toContainText('2.04 s');
  await expect(readout(page)).toContainText('20.41 m');
  await expect(readout(page)).toContainText('0 m/s');
  await expect(readout(page)).toContainText('−9.8 m/s²');
  await expect(page.getByTestId('vertical-descent-step')).toContainText('讲解步骤 1/4');

  await progress(page).fill('0.5');
  await expect(readout(page)).toContainText('1.02 s');
  await expect(readout(page)).toContainText('3.06 s');
  await expect(readout(page)).toContainText('15.31 m');
  await expect(readout(page)).toContainText('-10 m/s');
  await expect(page.getByTestId('vertical-descent-step')).toContainText('讲解步骤 3/4');
  const velocityArrow = page.getByTestId('vertical-descent-velocity-arrow');
  expect(Number(await velocityArrow.getAttribute('y2'))).toBeGreaterThan(Number(await velocityArrow.getAttribute('y1')));

  await progress(page).press('End');
  await expect(readout(page).locator('div').filter({ hasText: '总经过时间 t' }).locator('strong')).toHaveText('4.08 s');
  await expect(readout(page)).toContainText('0 m');
  await expect(readout(page)).toContainText('-20 m/s');
  await expect(page.getByTestId('vertical-descent-status')).toContainText('不表示地面或碰撞');
  await expect(page.getByTestId('vertical-descent-step')).toContainText('讲解步骤 4/4');
  await expect(page.getByTestId('vertical-descent-svg')).toHaveAttribute('aria-label', /已返回抛出高度.*不表示碰撞/);

  await page.getByRole('slider', { name: '重力加速度大小 g' }).fill('10');
  await progress(page).fill('0.5');
  await expect(readout(page).locator('div').filter({ hasText: '下降时间 τ' }).locator('strong')).toHaveText('1 s');
  await expect(readout(page).locator('div').filter({ hasText: '总经过时间 t' }).locator('strong')).toHaveText('3 s');
  await expect(readout(page).locator('div').filter({ hasText: '当前高度 h' }).locator('strong')).toHaveText('15 m');
  await expect(readout(page).locator('div').filter({ hasText: '有符号速度 v' }).locator('strong')).toHaveText('-10 m/s');
  await progress(page).press('End');
  await expect(readout(page).locator('div').filter({ hasText: '总经过时间 t' }).locator('strong')).toHaveText('4 s');
});

test('320px 窄屏、参数联动、三道练习及刷新恢复默认值可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expectNoPageOverflow(page, 320);
  await expect(page.getByTestId('vertical-descent-status')).toContainText('不是真实计时');

  const speed = page.getByRole('slider', { name: '向上初速度 v₀' });
  await speed.press('End');
  await expect(speed).toHaveValue('30');
  await progress(page).press('End');
  await expect(readout(page)).toContainText('0 m');
  await expect(readout(page)).toContainText('-30 m/s');

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['2', '-10', '4'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);

  await speed.press('Home');
  await progress(page).press('Home');
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-vertical-upward-descent$/);
  await expect(speed).toHaveValue('20');
  await expect(readout(page)).toContainText('20.41 m');
  await expectNoPageOverflow(page, 320);
});
