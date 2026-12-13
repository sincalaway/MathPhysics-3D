import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const title = '竖直自由落体：下落距离与速度';
const topicPath = '/#/topic/junior-free-fall';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('free-fall-readout');
const targetTime = (page: import('@playwright/test').Page) => page.getByRole('slider', { name: '目标下落时间 t' });
const progress = (page: import('@playwright/test').Page) => page.getByRole('slider', { name: '动画进度' });

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页统计更新为 96 条/44 项，能从目录进入保留草稿标记的自由落体主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-free-fall$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('目标时间、逐步读数和方向箭头遵守从静止下落模型', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(readout(page)).toContainText('2 s');
  await expect(readout(page)).toContainText('0 m');
  await expect(readout(page)).toContainText('0 m/s');
  await expect(page.getByTestId('free-fall-step')).toContainText('讲解步骤 1/4');
  await expect(page.getByTestId('free-fall-velocity-arrow')).toHaveCount(0);
  await expect(page.getByTestId('free-fall-status')).toContainText('不是实验计时');

  await progress(page).press('Home');
  for (let step = 0; step < 50; step += 1) await progress(page).press('ArrowRight');
  await expect(readout(page)).toContainText('4.9 m');
  await expect(readout(page)).toContainText('9.8 m/s');
  await expect(page.getByTestId('free-fall-step')).toContainText('讲解步骤 3/4');
  const intermediateArrow = page.getByTestId('free-fall-velocity-arrow');
  expect(Number(await intermediateArrow.getAttribute('y2'))).toBeGreaterThan(Number(await intermediateArrow.getAttribute('y1')));

  await targetTime(page).press('End');
  await expect(targetTime(page)).toHaveValue('4');
  await progress(page).press('End');
  await expect(readout(page)).toContainText('78.4 m');
  await expect(readout(page)).toContainText('39.2 m/s');
  await expect(page.getByTestId('free-fall-step')).toContainText('讲解步骤 4/4');
  await expect(page.getByTestId('free-fall-status')).toContainText('不模拟地面、碰撞或反弹');
  const finalArrow = page.getByTestId('free-fall-velocity-arrow');
  expect(Number(await finalArrow.getAttribute('y2'))).toBeGreaterThan(Number(await finalArrow.getAttribute('y1')));
});

test('320px 视口无页面溢出，三道练习可作答且深链刷新回到默认状态', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expectNoPageOverflow(page, 320);
  await expect(page.getByTestId('free-fall-status')).toContainText('忽略空气阻力');
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['4.9', '29.4', '19.6'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);

  await targetTime(page).press('End');
  await progress(page).press('End');
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-free-fall$/);
  await expect(targetTime(page)).toHaveValue('2');
  await expect(readout(page)).toContainText('0 m');
  await expect(readout(page)).toContainText('0 m/s');
  await expectNoPageOverflow(page, 320);
});
