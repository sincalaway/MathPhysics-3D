import { expect, test } from '@playwright/test';

const path = '/#/topic/junior-refraction';
const title = '光的折射：入射角与折射角';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('首页显示 43 项初中物理并可进入折射草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有43项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-refraction$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认折射计算、讲解步骤和临界全反射边界', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(path);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByText('讲解进度', { exact: true })).toBeVisible();
  await expect(page.getByTestId('refraction-readout')).toContainText('32.04°');
  await parameter(page, 'incidentAngle').fill('30');
  await expect(page.getByTestId('refraction-readout')).toContainText('22.03°');
  await parameter(page, 'n1').fill('1.5');
  await parameter(page, 'n2').fill('1');
  await parameter(page, 'incidentAngle').fill('42');
  await expect(page.getByTestId('refraction-condition')).toContainText('发生全反射；本批不模拟反射光');
  await expect(page.getByTestId('refraction-readout')).toContainText('—');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('refraction-step')).toContainText('第 3 步 / 3');
});

test('移动端无横向溢出且三道练习接受准确近似答案', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(path);
  await expect(page.locator('body').evaluate((element) => element.scrollWidth)).resolves.toBeLessThanOrEqual(320);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  await answers.nth(0).fill('22.04');
  await page.getByRole('button', { name: '检查答案' }).nth(0).click();
  await expect(page.getByText('再想一想')).toHaveCount(1);
  for (const [index, answer] of ['22.03', '48.59', '0'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
});
