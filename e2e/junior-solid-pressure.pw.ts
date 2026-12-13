import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-solid-pressure';
const title = '固体压强与受力面积';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const readout = (page: import('@playwright/test').Page) => page.getByTestId('solid-pressure-readout');

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页计数更新为 96 条和初中物理四十四项，可进入固体压强草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-solid-pressure$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('公式、默认值、参数联动、面积反比比较与讲解步骤一致', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math', { name: '公式：p=\\frac{F_{\\perp}}{S}' })).toBeVisible();
  await expect(page.locator('.formula-card .katex-mathml mfrac')).toHaveCount(1);
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(parameter(page, 'normalForce')).toHaveValue('60');
  await expect(parameter(page, 'contactArea')).toHaveValue('20');
  await expect(readout(page)).toContainText('30,000 Pa');
  await expect(page.getByRole('img', { name: /平均压强 30,000 帕.*面积加倍后，平均压强为 15,000 帕/ })).toBeVisible();
  await parameter(page, 'normalForce').fill('80');
  await expect(readout(page)).toContainText('40,000 Pa');
  await parameter(page, 'contactArea').fill('40');
  await expect(readout(page)).toContainText('20,000 Pa');
  await expect(page.locator('.solid-pressure-stage > p.physics-caption').last()).toContainText('1 cm²=10⁻⁴ m²');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('solid-pressure-step')).toContainText('讲解步骤 3/3');
  await expect(page.getByRole('img', { name: /支持力大小等于重力.*局部压强分布未模拟/ })).toBeVisible();
});

test('320px 窄屏、键盘横向查看、三道练习与 Hash 深链刷新正常', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);
  const region = page.getByRole('region', { name: /左右方向键横向查看/ });
  expect(await region.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await region.evaluate((element) => element.clientWidth));
  await region.focus();
  await page.keyboard.press('ArrowRight');
  expect(await region.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['20000', '30000', '15000'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-solid-pressure$/);
  await expect(parameter(page, 'normalForce')).toHaveValue('60');
  await expect(parameter(page, 'contactArea')).toHaveValue('20');
  await expectNoPageOverflow(page, 320);
});
