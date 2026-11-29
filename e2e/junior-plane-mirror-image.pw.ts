import { expect, test } from '@playwright/test';

const path = '/#/topic/junior-plane-mirror-image';
const title = '平面镜成像的物像关系';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('首页显示 36 项初中物理并可进入平面镜成像草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有36项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-plane-mirror-image$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('等距等高读数与反射光线方向正确，并随物距物高更新', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(path);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  const readout = page.getByTestId('plane-mirror-image-readout');
  await expect(readout).toContainText('1.50 m');
  await expect(readout).toContainText('1.00 m / 1.00 m');
  const reflectedRay = page.locator('.plane-mirror-image-ray--reflected').first();
  await expect(reflectedRay).toHaveAttribute('x1', '310');
  await expect(reflectedRay).toHaveAttribute('x2', '70');
  await expect(page.locator('.plane-mirror-image-extension')).toHaveCount(2);

  await parameter(page, 'objectDistance').fill('0.5');
  await parameter(page, 'objectHeight').fill('2');
  const reflectedEndpoints = await page.locator('.plane-mirror-image-ray--reflected').evaluateAll((rays) =>
    rays.map((ray) => Number(ray.getAttribute('y2'))),
  );
  expect(reflectedEndpoints.every((y) => y >= 28 && y <= 232)).toBe(true);

  await parameter(page, 'objectDistance').fill('2.5');
  await parameter(page, 'objectHeight').fill('1.5');
  await expect(readout).toContainText('2.50 m');
  await expect(readout).toContainText('1.50 m / 1.50 m');
  await page.getByRole('slider', { name: '动画进度' }).press('Home');
  await expect(page.getByTestId('plane-mirror-image-step')).toContainText('第 1 步 / 3');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('plane-mirror-image-step')).toContainText('第 3 步 / 3');
});

test('320 px 视口无页面横向溢出，三道练习接受正确答案', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(path);
  await expect(page.locator('body').evaluate((element) => element.scrollWidth)).resolves.toBeLessThanOrEqual(320);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['2', '1.2', '0.75'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
});
