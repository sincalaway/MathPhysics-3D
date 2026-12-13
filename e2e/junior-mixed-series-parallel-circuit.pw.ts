import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-mixed-series-parallel-circuit';
const title = '串联与并联组合的混联电路';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('mixed-series-parallel-readout');
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('首页计数包含新草稿并可从初中物理目录进入混联主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-mixed-series-parallel-circuit$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认数值、拓扑与主干/支路电流和电压读数正确', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByRole('img', { name: /R1 串联 R2 与 R3 并联.*并联等效电阻 20\.00 欧姆.*总等效电阻 40\.00 欧姆.*总电流和 R1 电流 0\.30 安培.*R2 支路电流 0\.20 安培.*R3 支路电流 0\.10 安培/ })).toBeVisible();
  await expect(readout(page)).toContainText('20.00 Ω');
  await expect(readout(page)).toContainText('40.00 Ω');
  await expect(readout(page)).toContainText('6.00 V / 0.30 A');
  await expect(readout(page)).toContainText('6.00 V / 0.20 A');
  await expect(readout(page)).toContainText('6.00 V / 0.10 A');
  await expect(page.getByText(/并非任意网络都能作串并联化简/)).toBeVisible();
});

test('电源电压与并联电阻变化后读数同步改变', async ({ page }) => {
  await page.goto(topicPath);
  await parameter(page, 'voltage').fill('18');
  await expect(readout(page)).toContainText('0.45 A');
  await expect(readout(page)).toContainText('9.00 V / 0.45 A');
  await expect(readout(page)).toContainText('9.00 V / 0.30 A');
  await expect(readout(page)).toContainText('9.00 V / 0.15 A');

  await parameter(page, 'resistance2').fill('60');
  await expect(readout(page)).toContainText('30.00 Ω');
  await expect(readout(page)).toContainText('50.00 Ω');
  await expect(readout(page)).toContainText('0.36 A');
  await expect(readout(page)).toContainText('7.20 V / 0.36 A');
  await expect(readout(page)).toContainText('10.80 V / 0.18 A');
});

test('320 px 无横向溢出，深链刷新和三道练习可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expect(page.locator('body').evaluate((element) => element.scrollWidth)).resolves.toBeLessThanOrEqual(320);
  await expect(parameter(page, 'voltage')).toHaveValue('12');
  await expect(parameter(page, 'resistance1')).toHaveValue('20');
  await expect(parameter(page, 'resistance2')).toHaveValue('30');
  await expect(parameter(page, 'resistance3')).toHaveValue('60');
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['20', '0.3', '0.1'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-mixed-series-parallel-circuit$/);
  await expect(readout(page)).toContainText('40.00 Ω');
});
