import { expect, test } from '@playwright/test';

const path = '/#/topic/junior-diverging-lens-virtual-image';
const title = '理想凹透镜成像：正立、缩小的虚像';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('初中物理目录显示 22 项并可进入凹透镜虚像草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有23项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-diverging-lens-virtual-image$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('负焦距形成同侧正立缩小虚像，实际折射光与虚线反向延长线分离', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(path);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  const readout = page.getByTestId('diverging-lens-readout');
  await expect(readout).toContainText('-1.00 m');
  await expect(readout).toContainText('-0.67 m');
  await expect(readout).toContainText('0.33');
  await expect(page.getByTestId('diverging-lens-classification')).toContainText('不能直接投射到屏幕');

  const extensionOrigins = await page.locator('[data-testid="diverging-lens-parallel-extension"], [data-testid="diverging-lens-focal-extension"]')
    .evaluateAll((lines) => lines.map((line) => [line.getAttribute('x1'), line.getAttribute('y1')].join(',')));
  expect(new Set(extensionOrigins).size).toBe(1);
  const refractedRays = await page.locator('[data-testid="diverging-lens-parallel-ray"], [data-testid="diverging-lens-central-ray"], [data-testid="diverging-lens-focal-ray"]')
    .evaluateAll((lines) => lines.map((line) => [Number(line.getAttribute('x1')), Number(line.getAttribute('x2'))]));
  expect(refractedRays.every(([x1, x2]) => x1 === 400 && x2 > 400)).toBe(true);

  await parameter(page, 'focalLength').fill('-0.5');
  await parameter(page, 'objectDistance').fill('0.8');
  await expect(readout).toContainText('-0.31 m');
  await expect(readout).toContainText('0.38');
});

test('320 px 无横向溢出、负焦距输入范围正确且三道练习可提交', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(path);
  await expect(page.locator('body').evaluate((element) => element.scrollWidth)).resolves.toBeLessThanOrEqual(320);
  await expect(parameter(page, 'focalLength')).toHaveAttribute('min', '-1');
  await expect(parameter(page, 'focalLength')).toHaveAttribute('max', '-0.5');
  await expect(parameter(page, 'objectDistance')).toHaveAttribute('min', '0.8');
  await expect(parameter(page, 'objectDistance')).toHaveAttribute('max', '4');
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['-5', '0.5', '1.5'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
});
