import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-electric-power-energy';
const title = '直流电路中的电功率与电能';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const readout = (page: import('@playwright/test').Page) => page.getByTestId('electric-power-energy-readout');
const conversion = (page: import('@playwright/test').Page) => page.getByTestId('electric-power-energy-conversion');
const progress = (page: import('@playwright/test').Page) => page.getByRole('slider', { name: '动画进度' });

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页显示 96 条结构化知识和 44 项初中物理，能进入电功率电能草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-electric-power-energy$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认公式、讲解步骤和电压电阻时间参数联动', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(page.getByText('讲解进度', { exact: true })).toBeVisible();
  await expect(page.getByText('讲解速度', { exact: true })).toBeVisible();
  await expect(page.getByText('时间进度', { exact: true })).toHaveCount(0);
  await expect(parameter(page, 'voltage')).toHaveValue('6');
  await expect(parameter(page, 'resistance')).toHaveValue('20');
  await expect(parameter(page, 'durationMinutes')).toHaveValue('1');
  await expect(readout(page)).toContainText('0.300 A');
  await expect(readout(page)).toContainText('1.80 W');
  await expect(readout(page)).toContainText('108 J');
  await expect(conversion(page)).toContainText('108 J = 0.0300 Wh = 0.0000300 kWh');
  await expect(page.getByRole('img', { name: /理想电源 6\.00 伏.*电流 0\.300 安培.*电阻吸收功率 1\.80 瓦/ })).toBeVisible();
  await expect(page.getByText(/P=I²R=U²\/R 只适用于此欧姆电阻/)).toBeVisible();

  await progress(page).press('End');
  await expect(page.getByTestId('electric-power-energy-step')).toContainText('第 3 步 / 3');
  await parameter(page, 'voltage').fill('12');
  await parameter(page, 'resistance').fill('30');
  await parameter(page, 'durationMinutes').fill('2');
  await expect(readout(page)).toContainText('0.400 A');
  await expect(readout(page)).toContainText('4.80 W');
  await expect(readout(page)).toContainText('2 min（120 s）');
  await expect(readout(page)).toContainText('576 J');
  await expect(conversion(page)).toContainText('576 J = 0.160 Wh = 0.000160 kWh');
});

test('320px 无页面横向溢出，边界与三道练习可用且刷新恢复默认值', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);

  await parameter(page, 'voltage').fill('1');
  await parameter(page, 'resistance').fill('60');
  await parameter(page, 'durationMinutes').fill('1');
  await expect(readout(page)).toContainText('0.0167 A');
  await expect(readout(page)).toContainText('0.0167 W');
  await expect(readout(page)).toContainText('1.00 J');
  await expectNoPageOverflow(page, 320);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of [
    '0.40 A；4.80 W；576 J；0.160 Wh',
    '7200 J；2.00 Wh；0.00200 kWh',
    '0.30 A；1.80 W；1080 J；0.300 Wh；不能',
  ].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await parameter(page, 'voltage').fill('12');
  await parameter(page, 'resistance').fill('10');
  await parameter(page, 'durationMinutes').fill('10');
  await expect(readout(page)).toContainText('1.20 A');
  await expect(readout(page)).toContainText('8,640 J');
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-electric-power-energy$/);
  await expect(parameter(page, 'voltage')).toHaveValue('6');
  await expect(parameter(page, 'resistance')).toHaveValue('20');
  await expect(parameter(page, 'durationMinutes')).toHaveValue('1');
  await expect(progress(page)).toHaveValue('0');
  await expectNoPageOverflow(page, 320);
});
