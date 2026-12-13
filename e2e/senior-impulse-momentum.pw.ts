import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/senior-impulse-momentum-1d';
const title = '一维冲量与动量变化';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const readouts = (page: import('@playwright/test').Page) => page.getByTestId('impulse-momentum-readout');

test('首页显示 150 条记录、21 条高中物理，并可进入冲量主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
  await expect(page.locator('#senior-physics-catalog')).toContainText(`高中物理 · 首批${SENIOR_PHYSICS_TOPIC_COUNT}项`);
  const topicLink = page.locator('#senior-physics-catalog').getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/senior-impulse-momentum-1d$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('默认读数、反向冲量、停下边界和零时长均保持带符号且物理表述明确', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(readouts(page)).toContainText('+8.00 N·s');
  await expect(readouts(page)).toContainText('-6.00 kg·m/s');
  await expect(readouts(page)).toContainText('+8.00 kg·m/s');
  await expect(readouts(page)).toContainText('+2.00 kg·m/s');
  await expect(readouts(page)).toContainText('+1.00 m/s');

  await parameter(page, 'averageNetForce').fill('-10');
  await expect(readouts(page)).toContainText('-8.00 N·s');
  await expect(page.locator('.impulse-force-negative')).toBeVisible();
  await parameter(page, 'velocityBefore').fill('4');
  await expect(readouts(page)).toContainText('0.00 kg·m/s');
  await expect(readouts(page)).toContainText('0.00 m/s');

  await parameter(page, 'velocityBefore').fill('-3');
  await parameter(page, 'duration').fill('0');
  await expect(readouts(page)).toContainText('0.00 N·s');
  await expect(readouts(page)).toContainText('-6.00 kg·m/s');
  await expect(readouts(page)).toContainText('-3.00 m/s');
  const svg = page.locator('svg[role="img"]');
  await expect(svg).toHaveAttribute('aria-label', /零时长区间平均合外力不定义/);
  await expect(page.getByText('Δt=0 · 区间平均合外力不定义 · J=0 N·s')).toBeVisible();
  await expect(page.locator('.impulse-force-negative')).toHaveCount(0);
  await expect(page.locator('body').evaluate((element) => element.scrollWidth)).resolves.toBeLessThanOrEqual(320);

  await parameter(page, 'averageNetForce').fill('0');
  await parameter(page, 'duration').fill('2');
  await expect(readouts(page)).toContainText('0.00 N·s');
  await expect(readouts(page)).toContainText('-3.00 m/s');
  const zeroForceLine = page.locator('.impulse-force-zero');
  await expect(zeroForceLine).toHaveCount(1);
  await expect(zeroForceLine).toHaveAttribute('y1', '276');
  await expect(zeroForceLine).toHaveAttribute('y2', '276');
});

test('四道练习均接受带符号速度并正确反馈', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  for (const [id, answer] of [
    ['senior-impulse-momentum-1d-1', '0'],
    ['senior-impulse-momentum-1d-2', '3'],
    ['senior-impulse-momentum-1d-3', '-2'],
    ['senior-impulse-momentum-1d-4', '-1'],
  ]) {
    const form = page.locator('form').filter({ has: page.locator(`#answer-${id}`) });
    await form.getByLabel('练习答案').fill(answer);
    await form.getByRole('button', { name: '检查答案' }).click();
    await expect(form.getByRole('status')).toContainText('答对了');
  }
});
