import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-specific-heat-temperature-change';
const title = '比热容与温度变化';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('specific-heat-readout');

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页显示 112 条知识点、初中物理 44 项并可进入比热容草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-specific-heat-temperature-change$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('年级待核')).toBeVisible();
});

test('默认水样品读数正确，材料、质量与升温幅度联动', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(page.getByRole('button', { name: '水 · 4184 J/(kg·°C)' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#parameter-massKg')).toHaveValue('0.5');
  await expect(page.locator('#parameter-temperatureChangeC')).toHaveValue('50');
  await expect(readout(page)).toContainText('104,600 J');
  await expect(readout(page)).toContainText('104.6 kJ');
  await expect(page.getByRole('img', { name: /水.*0.50 千克.*104,600 焦耳/ })).toBeVisible();

  await page.getByRole('button', { name: '铜 · 385 J/(kg·°C)' }).click();
  await page.locator('#parameter-massKg').fill('1');
  await page.locator('#parameter-temperatureChangeC').fill('50');
  await expect(readout(page)).toContainText('19,250 J');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('specific-heat-equation')).toContainText('Q = 19,250 J = 19.25 kJ');
});

test('320px 无横向溢出，零温差与三道练习可用，深链刷新保留主题', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);

  await page.locator('#parameter-temperatureChangeC').fill('0');
  await expect(readout(page)).toContainText('0 J');
  await expectNoPageOverflow(page, 320);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['16736', '19250', '33472'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.locator('#parameter-temperatureChangeC').fill('50');
  await expect(readout(page)).toContainText('104,600 J');
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-specific-heat-temperature-change$/);
  await expect(page.getByRole('button', { name: '水 · 4184 J/(kg·°C)' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#parameter-massKg')).toHaveValue('0.5');
  await expectNoPageOverflow(page, 320);
});
