import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const title = '水平面上静止物体的静摩擦力';
const topicPath = '/#/topic/junior-static-friction';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('static-friction-readout');
const parameter = (page: import('@playwright/test').Page, label: string) => page.getByRole('slider', { name: label });

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页显示 112 条知识点和 44 项初中物理，可进入静摩擦草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-static-friction$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('静摩擦实际值随外力变化，不等于上限；方向、临界与超限状态正确', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(parameter(page, '静止物体质量 m')).toHaveValue('2');
  await expect(parameter(page, '静摩擦因数 μₛ')).toHaveValue('0.5');
  await expect(parameter(page, '水平外力大小 F∥')).toHaveValue('4');
  await expect(readout(page)).toContainText('19.6 N');
  await expect(readout(page)).toContainText('最大静摩擦力 fₛ,max=μₛN9.8 N');
  await expect(readout(page)).toContainText('4 N，向右');
  await expect(readout(page)).toContainText('4 N，向左');
  await expect(readout(page)).toContainText('实际静摩擦力');
  await expect(page.getByRole('img', { name: /实际静摩擦力 4 牛，方向向左/ })).toBeVisible();

  await page.getByRole('button', { name: '向左', exact: true }).click();
  await expect(readout(page)).toContainText('4 N，向左');
  await expect(readout(page)).toContainText('4 N，向右');
  await expect(page.getByRole('img', { name: /实际静摩擦力 4 牛，方向向右/ })).toBeVisible();

  await parameter(page, '水平外力大小 F∥').fill('9.8');
  await expect(page.getByTestId('static-friction-status')).toContainText('临界状态');
  await expect(readout(page)).toContainText('9.8 N');
  await parameter(page, '水平外力大小 F∥').fill('10');
  await expect(page.getByTestId('static-friction-status')).toContainText('不能保持静止');
  await expect(readout(page)).toContainText('不适用');
  await expect(page.getByRole('img', { name: /实际静摩擦力 不适用，静摩擦无法平衡/ })).toBeVisible();
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('static-friction-step')).toContainText('讲解步骤 4/4');
});

test('320px 窄屏无横向溢出，三道练习可答，刷新后恢复草稿深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expectNoPageOverflow(page, 320);
  await expect(page.getByText(/μₛN 是经验上限而非总等于实际值/)).toBeVisible();
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['4', '11.76', '9.8'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-static-friction$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(parameter(page, '静止物体质量 m')).toHaveValue('2');
  await expect(parameter(page, '水平外力大小 F∥')).toHaveValue('4');
  await expectNoPageOverflow(page, 320);
});
