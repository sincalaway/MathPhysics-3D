import { expect, test } from '@playwright/test';

const path = '/#/topic/junior-converging-lens-real-image';
const title = '理想凸透镜成像：物体位于焦距外';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('首页显示 28 项初中物理并可进入凸透镜成像草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有28项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-converging-lens-real-image$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('三条近轴主光线在透镜另一侧共点，且物距相对 2f 决定像大小', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(path);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();

  const readout = page.getByTestId('converging-lens-readout');
  const classification = page.getByTestId('converging-lens-classification');
  await expect(readout).toContainText('2.00 m');
  await expect(readout).toContainText('-1.00');
  const endpoints = await page.locator('[data-testid="converging-lens-parallel-ray"], [data-testid="converging-lens-central-ray"], [data-testid="converging-lens-focal-ray"]')
    .evaluateAll((rays) => rays.map((ray) => [ray.getAttribute('x2'), ray.getAttribute('y2')].join(',')));
  expect(new Set(endpoints).size).toBe(1);

  await parameter(page, 'objectDistance').fill('1.5');
  await expect(readout).toContainText('3.00 m');
  await expect(readout).toContainText('-2.00');
  await expect(classification).toContainText('物在 f 与 2f 之间，像在 2f 以外');
  await expect(classification).toContainText('像放大、倒立');

  await parameter(page, 'objectDistance').fill('2');
  await expect(classification).toContainText('物、像都在 2f 处；像等大、倒立');

  await parameter(page, 'objectDistance').fill('4');
  await expect(readout).toContainText('1.33 m');
  await expect(readout).toContainText('-0.33');
  await expect(classification).toContainText('物在 2f 以外，像在 f 与 2f 之间');
  await expect(classification).toContainText('像缩小、倒立');

  await page.getByRole('slider', { name: '动画进度' }).press('Home');
  await expect(page.getByTestId('converging-lens-step')).toContainText('第 1 步 / 3');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('converging-lens-step')).toContainText('第 3 步 / 3');
});

test('320 px 无页面横向溢出，焦外控件与三道练习可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(path);
  await expect(page.locator('body').evaluate((element) => element.scrollWidth)).resolves.toBeLessThanOrEqual(320);
  await expect(parameter(page, 'objectDistance')).toHaveAttribute('min', '1.5');
  await expect(parameter(page, 'focalLength')).toHaveAttribute('max', '1');
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['15', '-1', '-4'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
});
