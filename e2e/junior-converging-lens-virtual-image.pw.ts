import { expect, test } from '@playwright/test';

const path = '/#/topic/junior-converging-lens-virtual-image';
const title = '理想凸透镜成像：物体位于焦距内';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('首页显示 29 项初中物理并可进入焦距内虚像草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有29项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-converging-lens-virtual-image$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('真实折射光发散，反向延长线交于同侧正立放大虚像', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(path);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  const readout = page.getByTestId('converging-lens-virtual-readout');
  await expect(readout).toContainText('-0.25 m');
  await expect(readout).toContainText('1.25');
  await expect(page.getByTestId('converging-lens-virtual-classification')).toContainText('不能投射到屏幕');

  const extensionOrigins = await page.locator('[data-testid="converging-lens-virtual-parallel-extension"], [data-testid="converging-lens-virtual-central-extension"], [data-testid="converging-lens-virtual-focal-extension"]')
    .evaluateAll((lines) => lines.map((line) => [line.getAttribute('x1'), line.getAttribute('y1')].join(',')));
  expect(new Set(extensionOrigins).size).toBe(1);
  const refractedRays = await page.locator('[data-testid="converging-lens-virtual-parallel-ray"], [data-testid="converging-lens-virtual-central-ray"], [data-testid="converging-lens-virtual-focal-ray"]')
    .evaluateAll((lines) => lines.map((line) => [Number(line.getAttribute('x1')), Number(line.getAttribute('x2'))]));
  expect(refractedRays.every(([x1, x2]) => x1 === 400 && x2 > 400)).toBe(true);

  await parameter(page, 'focalLength').fill('0.5');
  await parameter(page, 'objectDistance').fill('0.3');
  await expect(readout).toContainText('-0.75 m');
  await expect(readout).toContainText('2.50');
});

test('320 px 无横向溢出，参数始终在焦距内且三道练习可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(path);
  await expect(page.locator('body').evaluate((element) => element.scrollWidth)).resolves.toBeLessThanOrEqual(320);
  await expect(parameter(page, 'objectDistance')).toHaveAttribute('min', '0.1');
  await expect(parameter(page, 'objectDistance')).toHaveAttribute('max', '0.3');
  await expect(parameter(page, 'focalLength')).toHaveAttribute('min', '0.5');
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['-10', '1.5', '4'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
});
