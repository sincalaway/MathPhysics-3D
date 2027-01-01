import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-series-parallel-circuit';
const title = '串联与并联电路中的电流、电压关系';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('series-parallel-readout');
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('首页总数和小学数学 35 条基线正确，初中物理四十四项列出串并联主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-series-parallel-circuit$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('详情默认串联，切换并联后拓扑、关系读数和电阻参数同步更新', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByRole('group', { name: '电路连接方式' }).getByRole('button', { name: '串联' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('img', { name: /串联电路.*总电流 0\.12 安培/ })).toBeVisible();
  await expect(readout(page)).toContainText('50.00 Ω');
  await expect(readout(page)).toContainText('0.12 A');
  await expect(readout(page)).toContainText('2.40 V / 0.12 A');
  await expect(readout(page)).toContainText('3.60 V / 0.12 A');

  await page.getByRole('group', { name: '电路连接方式' }).getByRole('button', { name: '并联' }).click();
  await expect(page.getByRole('img', { name: /并联电路.*总电流 0\.50 安培/ })).toBeVisible();
  await expect(readout(page)).toContainText('12.00 Ω');
  await expect(readout(page)).toContainText('0.50 A');
  await expect(readout(page)).toContainText('6.00 V / 0.30 A');
  await expect(readout(page)).toContainText('6.00 V / 0.20 A');

  await parameter(page, 'resistance1').fill('30');
  await expect(page.getByRole('img', { name: /电阻一 30 欧姆/ })).toBeVisible();
  await expect(readout(page)).toContainText('15.00 Ω');
  await expect(readout(page)).toContainText('0.40 A');
  await expect(readout(page)).toContainText('6.00 V / 0.20 A');
});

test('320px 窄屏下公式、条件、三道练习和 Hash 深链刷新正常', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  await expect(page.getByText(/忽略导线电阻和电源内阻/)).toBeVisible();
  await page.getByRole('group', { name: '电路连接方式' }).getByRole('button', { name: '并联' }).click();
  await expect(readout(page)).toContainText('0.50 A');

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  await answers.nth(0).fill('0');
  await page.getByRole('button', { name: '检查答案' }).nth(0).click();
  await expect(page.getByText('再想一想')).toBeVisible();
  for (const [index, answer] of ['0.2', '0.3', '6'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-series-parallel-circuit$/);
  await expect(page.getByRole('group', { name: '电路连接方式' }).getByRole('button', { name: '串联' })).toHaveAttribute('aria-pressed', 'true');
  await expect(parameter(page, 'voltage')).toHaveValue('6');
  await expect(parameter(page, 'resistance1')).toHaveValue('20');
  await expect(parameter(page, 'resistance2')).toHaveValue('30');
  await expect(readout(page)).toContainText('50.00 Ω');
});
