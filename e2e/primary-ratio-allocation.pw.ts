import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-ratio-allocation';
const title = '按比例分配';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('按比例分配可从目录打开，默认计算、余数提示和有效份额随参数更新', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-ratio-allocation$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('img', { name: /总量 75.*比 2:3.*总份数 5.*每一份 15.*第一部分 30.*第二部分 45/ })).toBeVisible();

  const formula = page.getByRole('complementary').getByRole('math').first();
  await expect(formula).toHaveAttribute('aria-busy', 'false');
  await expect(formula.locator('.katex-error')).toHaveCount(0);
  const progress = page.getByRole('slider', { name: '讲解进度' });
  await progress.press('Home');
  await expect(page.getByTestId('ratio-allocation-stage')).toContainText('第 1 步');
  await expect(page.getByTestId('ratio-allocation-step-parts')).toHaveAttribute('data-visible', 'false');
  await progress.press('End');
  await expect(page.getByTestId('ratio-allocation-step-parts')).toContainText('2+3=5');
  await expect(page.getByTestId('ratio-allocation-step-unit')).toContainText('75÷5=15');
  await expect(page.getByTestId('ratio-allocation-step-shares')).toContainText('2×15=30；3×15=45');
  await expect(page.getByTestId('ratio-allocation-step-check')).toContainText('30+45=75');

  await parameter(page, 'total').fill('76');
  await expect(page.getByTestId('ratio-allocation-warning')).toContainText('76÷5=15 余 1');
  await expect(page.getByTestId('ratio-allocation-step-shares')).toContainText('不能按整数份额整分');
  await parameter(page, 'total').fill('75');
  await parameter(page, 'secondRatioPart').fill('1');
  await expect(page.getByTestId('ratio-allocation-input')).toContainText('2:1');
  await expect(page.getByTestId('ratio-allocation-step-shares')).toContainText('2×25=50；1×25=25');
  await expect(page.getByTestId('ratio-allocation-warning')).toHaveCount(0);
});

test('320px 窄屏可完成三道按比例分配练习，刷新深链后恢复默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['30', '48', '30'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await parameter(page, 'total').fill('76');
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-ratio-allocation$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(parameter(page, 'total')).toHaveValue('75');
  await expect(parameter(page, 'firstRatioPart')).toHaveValue('2');
  await expect(parameter(page, 'secondRatioPart')).toHaveValue('3');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
