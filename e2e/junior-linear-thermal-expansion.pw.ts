import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-linear-thermal-expansion';
const title = '固体的线膨胀与温度变化';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('linear-expansion-readout');

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页显示 112 条知识点、初中物理 44 项并可进入线膨胀草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-linear-thermal-expansion$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('年级待核')).toBeVisible();
});

test('材料选择、温差正负变化和零温差会更新线膨胀读数', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(page.getByRole('button', { name: '铝（代表值）· 25' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#parameter-initialLengthM')).toHaveValue('2');
  await expect(page.locator('#parameter-temperatureChangeC')).toHaveValue('40');
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.fill('1');
  await expect(readout(page)).toContainText('铝 · 25 × 10⁻⁶/°C');
  await expect(readout(page)).toContainText('+2.000 mm');
  await expect(readout(page)).toContainText('2.002000 m');

  await page.getByRole('button', { name: '铜（代表值）· 17' }).click();
  await page.locator('#parameter-initialLengthM').fill('3');
  await page.locator('#parameter-temperatureChangeC').fill('50');
  await expect(readout(page)).toContainText('铜 · 17 × 10⁻⁶/°C');
  await expect(readout(page)).toContainText('+2.550 mm');
  await expect(readout(page)).toContainText('3.002550 m');

  await page.locator('#parameter-temperatureChangeC').fill('-20');
  await expect(readout(page)).toContainText('−1.020 mm');
  await expect(readout(page)).toContainText('2.998980 m');
  await page.locator('#parameter-temperatureChangeC').fill('0');
  await expect(readout(page)).toContainText('0.000 mm');
  await expect(readout(page)).toContainText('3.000000 m');
});

test('三道练习、公式边界和 320px 窄屏可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['2.55', '-0.48', '0'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-linear-thermal-expansion$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(readout(page)).toContainText('+2.000 mm');
  await expectNoPageOverflow(page, 320);
});
