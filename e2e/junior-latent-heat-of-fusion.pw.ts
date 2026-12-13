import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-latent-heat-of-fusion';
const title = '冰在熔点熔化时的潜热';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('latent-fusion-readout');

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页显示 112 条知识点、初中物理 44 项并可进入潜热草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-latent-heat-of-fusion$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('年级待核')).toBeVisible();
});

test('0/50/100% 熔化进度和质量联动显示潜热读数', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(page.locator('#parameter-initialMassKg')).toHaveValue('0.5');
  const progress = page.getByRole('slider', { name: '动画进度' });
  await expect(readout(page)).toContainText('0%');
  await expect(readout(page)).toContainText('0 J');
  await expect(page.getByTestId('latent-fusion-step')).toContainText('未熔化');

  await progress.fill('0.5');
  await expect(readout(page)).toContainText('50%');
  await expect(readout(page)).toContainText('0.250 kg');
  await expect(readout(page)).toContainText('83,500 J');
  await expect(page.getByTestId('latent-fusion-step')).toContainText('部分熔化');
  await expect(page.getByTestId('latent-fusion-equation')).toContainText('0.250 kg × 334,000 J/kg = 83,500 J');

  await page.locator('#parameter-initialMassKg').fill('1');
  await expect(readout(page)).toContainText('167,000 J');
  await progress.fill('1');
  await expect(readout(page)).toContainText('100%');
  await expect(readout(page)).toContainText('1.000 kg');
  await expect(readout(page)).toContainText('334,000 J');
  await expect(page.getByTestId('latent-fusion-step')).toContainText('刚完成');
});

test('练习、深链刷新和 320px 窄屏可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['66800', '0.3', '50'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-latent-heat-of-fusion$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(readout(page)).toContainText('0 J');
  await expectNoPageOverflow(page, 320);
});
