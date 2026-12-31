import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';
const topicPath = '/#/topic/primary-length-unit-conversion';
const title = '长度单位换算：mm、cm、m、km';
test('长度单位专题可从目录打开并按定点进率逐步展示', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('#primary-catalog').getByRole('link', { name: title })).toBeVisible();
  await page.locator('#primary-catalog').getByRole('link', { name: title }).click();
  await expect(page).toHaveURL(/#\/topic\/primary-length-unit-conversion$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('slider', { name: '讲解进度' })).toBeVisible();
  await expect(page.getByRole('slider', { name: '时间进度' })).toHaveCount(0);
  await expect(page.locator('.formula .katex')).toBeVisible();
  await expect(page.locator('.formula .katex-error')).toHaveCount(0);
  await expect(page.getByRole('img', { name: /123 mm.*12\.3 cm.*0\.123 m.*0\.000123 km/ })).toBeVisible();
  const progress = page.getByRole('slider', { name: '讲解进度' });
  await progress.press('End');
  await expect(page.getByTestId('length-unit-readout-km')).toContainText('0.000123 km');
  const note = page.locator('.length-unit-conversion-note');
  await expect(note).toContainText('10 mm=1 cm');
  await expect(note).toContainText('100 cm=1 m');
  await expect(note).toContainText('1000 m=1 km');
});

test('长度单位输入可实际切换并验证双向与跨级结果，刷新恢复默认', async ({ page }) => {
  await page.goto(topicPath);
  const value = page.locator('#parameter-value');
  const unitGroup = page.getByRole('group', { name: '输入单位' });
  const setValue = async (nextValue: string) => value.evaluate((input, next) => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    setter?.call(input, next);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, nextValue);
  await setValue('35');
  await unitGroup.getByRole('button', { name: 'cm', exact: true }).click();
  await page.getByRole('slider', { name: '讲解进度' }).press('End');
  await expect(page.getByTestId('length-unit-readout-mm')).toContainText('350 mm');
  await expect(page.getByTestId('length-unit-readout-m')).toContainText('0.35 m');
  await expect(page.getByTestId('length-unit-readout-km')).toContainText('0.00035 km');

  await setValue('4');
  await unitGroup.getByRole('button', { name: 'm', exact: true }).click();
  await expect(page.getByTestId('length-unit-readout-mm')).toContainText('4000 mm');
  await expect(page.getByTestId('length-unit-readout-cm')).toContainText('400 cm');
  await expect(page.getByTestId('length-unit-readout-km')).toContainText('0.004 km');

  await setValue('2');
  await unitGroup.getByRole('button', { name: 'km', exact: true }).click();
  await expect(page.getByTestId('length-unit-readout-m')).toContainText('2000 m');
  await expect(page.getByTestId('length-unit-readout-mm')).toContainText('2000000 mm');

  await page.reload();
  await expect(page.locator('#parameter-value')).toHaveValue('123');
  await expect(unitGroup.getByRole('button', { name: 'mm', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('length-unit-source')).toContainText('123 mm');
});
test('320px 窄屏可完成三道长度换算练习且无横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['350', '2.5', '3000000'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
});
