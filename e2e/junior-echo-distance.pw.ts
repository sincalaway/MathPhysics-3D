import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-echo-distance';
const title = '回声测距：声音往返时间与距离';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('echo-distance-readouts');

async function setRangeFromMin(locator: import('@playwright/test').Locator, steps: number) {
  await locator.focus();
  await locator.press('Home');
  for (let index = 0; index < steps; index += 1) await locator.press('ArrowRight');
}

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页计数为 96 条和初中物理 44 项，能进入回声测距草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-echo-distance$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('年级与教材待核')).toBeVisible();
});

test('回声往返时间除以两程，参数和声脉冲进度正确联动', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(readout(page)).toContainText('68.60 m');
  await expect(readout(page)).toContainText('137.20 m');
  await expect(readout(page)).toContainText('0.40 s');
  await expect(page.getByText('d = v tₑ / 2')).toBeVisible();
  await expect(page.locator('svg.echo-distance-svg')).toHaveAttribute('aria-label', expect.stringContaining('进度仅是讲解步骤'));

  await setRangeFromMin(page.locator('#parameter-speedOfSoundMPerS'), 0);
  await expect(readout(page)).toContainText('66.20 m');
  await expect(readout(page)).toContainText('132.40 m');
  await page.locator('#parameter-echoTimeS').focus();
  await page.locator('#parameter-echoTimeS').press('End');
  await expect(readout(page)).toContainText('99.30 m');
  await expect(readout(page)).toContainText('0.60 s');

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  for (let index = 0; index < 50; index += 1) await progress.press('ArrowRight');
  await expect(page.getByTestId('echo-distance-pulse')).toHaveAttribute('cx', '548');
  await progress.press('End');
  await expect(page.getByTestId('echo-distance-pulse')).toHaveAttribute('cx', '72');
});

test('三道练习、往返路径说明与 320px 窄屏可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['85.75', '0.30', '343'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-echo-distance$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);
});
