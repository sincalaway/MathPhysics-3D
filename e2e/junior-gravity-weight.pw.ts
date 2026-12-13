import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const title = '重力与质量：地球和月球上的重量对比';
const topicPath = '/#/topic/junior-gravity-weight';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('gravity-weight-readout');
const mass = (page: import('@playwright/test').Page) => page.getByRole('slider', { name: '物体质量 m' });

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页显示 96 条/44 项，新重力主题保留草稿标记', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-gravity-weight$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('同质量在地球与月球上重量不同，参数改变与条形比例同步更新', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(readout(page)).toContainText('5 kg（两处相同）');
  await expect(readout(page)).toContainText('49 N');
  await expect(readout(page)).toContainText('8.1 N');
  await expect(page.getByTestId('gravity-weight-step')).toContainText('讲解步骤 1/4');
  const earthWidth = Number(await page.getByTestId('gravity-weight-earth-bar').getAttribute('width'));
  const moonWidth = Number(await page.getByTestId('gravity-weight-moon-bar').getAttribute('width'));
  expect(moonWidth / earthWidth).toBeCloseTo(1.62 / 9.8, 2);

  await mass(page).fill('10');
  await expect(readout(page)).toContainText('10 kg（两处相同）');
  await expect(readout(page)).toContainText('98 N');
  await expect(readout(page)).toContainText('16.2 N');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('gravity-weight-step')).toContainText('讲解步骤 4/4');
});

test('320px 窄屏无页面级溢出，三道练习可答且刷新恢复 5kg 默认值', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expectNoPageOverflow(page, 320);
  await expect(page.getByText(/不模拟秤的表观读数/)).toBeVisible();
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['6.48', '98,16.2', '5'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-gravity-weight$/);
  await expect(mass(page)).toHaveValue('5');
  await expect(readout(page)).toContainText('49 N');
  await expect(readout(page)).toContainText('8.1 N');
  await expectNoPageOverflow(page, 320);
});
