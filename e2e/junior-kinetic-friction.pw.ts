import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const title = '水平面上滑动物体的动摩擦力';
const topicPath = '/#/topic/junior-kinetic-friction';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('kinetic-friction-readout');
const parameter = (page: import('@playwright/test').Page, label: string) => page.getByRole('slider', { name: label });

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页显示 112 条知识点和 44 项初中物理，可进入动摩擦草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-kinetic-friction$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('展示 N=mg 与近似 fₖ=μₖN，参数和相对滑动方向联动', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(parameter(page, '滑动物体质量 m')).toHaveValue('2');
  await expect(parameter(page, '动摩擦因数 μₖ')).toHaveValue('0.3');
  await expect(readout(page)).toContainText('19.6 N');
  await expect(readout(page)).toContainText('5.88 N');
  await expect(readout(page)).toContainText('向右');
  await expect(page.getByRole('img', { name: /相对水平面向右滑动.*动摩擦力大小 5\.88 牛，方向向左/ })).toBeVisible();
  await expect(page.getByRole('combobox', { name: '讲解速度' })).toHaveValue('1');
  await expect(page.getByText('讲解进度', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: '向左', exact: true }).click();
  await expect(readout(page)).toContainText('向左');
  await expect(readout(page)).toContainText('向右');
  await expect(page.getByRole('img', { name: /相对水平面向左滑动.*动摩擦力大小 5\.88 牛，方向向右/ })).toBeVisible();

  await parameter(page, '滑动物体质量 m').fill('4');
  await parameter(page, '动摩擦因数 μₖ').fill('0.5');
  await expect(readout(page)).toContainText('39.2 N');
  await expect(readout(page)).toContainText('19.6 N');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('kinetic-friction-step')).toContainText('讲解步骤 5/5');
});

test('320px 窄屏无横向溢出，三道练习可答，刷新后恢复草稿深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expectNoPageOverflow(page, 320);
  await expect(page.getByText(/方向与相对滑动相反，但不单独决定加速度/)).toBeVisible();
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['5.88', '9.8', '5.88'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-kinetic-friction$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(parameter(page, '滑动物体质量 m')).toHaveValue('2');
  await expect(parameter(page, '动摩擦因数 μₖ')).toHaveValue('0.3');
  await expectNoPageOverflow(page, 320);
});
