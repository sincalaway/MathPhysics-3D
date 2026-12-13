import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-joule-heating';
const title = '焦耳定律与电流的热效应';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const readout = (page: import('@playwright/test').Page) => page.getByTestId('joule-heating-readout');

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页显示 112 条知识点、初中物理 44 项并可进入焦耳定律草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-joule-heating$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认焦耳热读数正确，电流、电阻和时间联动', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(parameter(page, 'currentA')).toHaveValue('0.5');
  await expect(parameter(page, 'resistanceOhm')).toHaveValue('20');
  await expect(parameter(page, 'durationMinutes')).toHaveValue('1');
  await expect(readout(page)).toContainText('5.00 W');
  await expect(readout(page)).toContainText('300 J');
  await expect(readout(page)).toContainText('0.0833 Wh');
  await expect(page.getByRole('img', { name: /恒定欧姆电阻 20\.0 欧姆.*产生热量 300 焦耳/ })).toBeVisible();

  await parameter(page, 'currentA').fill('1');
  await parameter(page, 'resistanceOhm').fill('30');
  await parameter(page, 'durationMinutes').fill('2');
  await expect(readout(page)).toContainText('30.0 W');
  await expect(readout(page)).toContainText('3,600 J');
  await expect(readout(page)).toContainText('2 min（120 s）');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('joule-heating-equation')).toContainText('Q = PΔt = 3,600 J');
});

test('320px 无横向溢出，零值边界、三道练习及深链刷新可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);

  await parameter(page, 'currentA').fill('0');
  await parameter(page, 'resistanceOhm').fill('60');
  await parameter(page, 'durationMinutes').fill('0');
  await expect(readout(page)).toContainText('0.00 W');
  await expect(readout(page)).toContainText('0.00 J');
  await expectNoPageOverflow(page, 320);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['P=30 W；Q=3600 J', 'P=2 W；Q=600 J', '4 倍；1200 J'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await parameter(page, 'currentA').fill('1');
  await parameter(page, 'resistanceOhm').fill('20');
  await parameter(page, 'durationMinutes').fill('10');
  await expect(readout(page)).toContainText('12,000 J');
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-joule-heating$/);
  await expect(parameter(page, 'currentA')).toHaveValue('0.5');
  await expect(parameter(page, 'resistanceOhm')).toHaveValue('20');
  await expect(parameter(page, 'durationMinutes')).toHaveValue('1');
  await expectNoPageOverflow(page, 320);
});
