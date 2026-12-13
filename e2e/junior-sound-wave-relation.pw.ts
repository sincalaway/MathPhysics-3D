import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-sound-wave-speed-frequency-wavelength';
const title = '声音的波速、频率与波长';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('sound-wave-readouts');

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页计数为 96 条和初中物理 44 项，可进入声波关系草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-sound-wave-speed-frequency-wavelength$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('年级与教材待核')).toBeVisible();
});

test('声波介质与频率参数按 v=fλ 更新，讲解进度不是传播时间', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(readout(page)).toContainText('343 m/s');
  await expect(readout(page)).toContainText('500 Hz');
  await expect(readout(page)).toContainText('0.686 m');
  await expect(page.getByText('v = fλ')).toBeVisible();
  await expect(page.locator('.timeline-control')).toContainText('讲解进度');
  await expect(page.locator('svg.sound-wave-svg')).toHaveAttribute('aria-label', expect.stringContaining('不是上下振动曲线'));

  await page.getByRole('button', { name: '淡水' }).click();
  await expect(readout(page)).toContainText('1480 m/s');
  await expect(readout(page)).toContainText('500 Hz');
  await expect(readout(page)).toContainText('2.960 m');

  const frequency = page.locator('#parameter-frequencyHz');
  await frequency.focus();
  await frequency.press('End');
  await expect(readout(page)).toContainText('1000 Hz');
  await expect(readout(page)).toContainText('1.480 m');

  await page.getByRole('button', { name: '空气' }).click();
  await expect(readout(page)).toContainText('0.343 m');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('sound-wave-lesson-step')).toContainText('第 4 步');
});

test('三道关系练习、320px窄屏与 Hash 深链刷新可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['1.715', '700', '1.480'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-sound-wave-speed-frequency-wavelength$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expectNoPageOverflow(page, 320);
});
