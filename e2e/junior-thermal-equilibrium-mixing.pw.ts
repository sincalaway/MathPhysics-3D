import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-thermal-equilibrium-mixing';
const title = '同种液体混合后的热平衡温度';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('thermal-equilibrium-readout');

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页显示 112 条知识点、初中物理 44 项并可进入热平衡草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-thermal-equilibrium-mixing$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('年级待核')).toBeVisible();
});

test('默认质量加权温度与热量收支正确，参数变化会重新计算', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(page.locator('#parameter-hotMassKg')).toHaveValue('0.2');
  await expect(page.locator('#parameter-coldMassKg')).toHaveValue('0.4');
  await expect(readout(page)).toContainText('40°C');
  await expect(readout(page)).toContainText('33,472 J');
  await expect(page.getByRole('img', { name: /热水 0.20 千克、80°C.*冷水 0.40 千克、20°C.*共同温度为 40°C/ })).toBeVisible();

  await page.locator('#parameter-hotMassKg').fill('0.4');
  await page.locator('#parameter-coldMassKg').fill('0.2');
  await expect(readout(page)).toContainText('60°C');
  await expect(readout(page)).toContainText('33,472 J');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('thermal-equilibrium-equation')).toContainText('=60°C');
});

test('320px 无横向溢出，三道练习可用且 Hash 深链刷新保持主题', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['60', '50', '70'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-thermal-equilibrium-mixing$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(readout(page)).toContainText('40°C');
  await expectNoPageOverflow(page, 320);
});
