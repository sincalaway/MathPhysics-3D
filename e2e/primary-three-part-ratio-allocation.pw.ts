import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-three-part-ratio-allocation';
const title = '三部分按比例分配';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('三部分专题可从目录打开，默认按 2:3:5 将 120 分成 24、36、60', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-three-part-ratio-allocation$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('img', { name: /总量 120.*比 2:3:5.*总份数 10.*每一份 12.*第一部分 24.*第二部分 36.*第三部分 60/ })).toBeVisible();

  const formula = page.getByRole('complementary').getByRole('math').first();
  await expect(formula).toHaveAttribute('aria-busy', 'false');
  await expect(formula.locator('.katex-error')).toHaveCount(0);
  const progress = page.getByRole('slider', { name: '讲解进度' });
  await progress.press('Home');
  await expect(page.getByTestId('three-part-ratio-allocation-stage')).toContainText('第 1 步');
  await expect(page.getByTestId('three-part-ratio-step-parts')).toHaveAttribute('data-visible', 'false');
  await progress.press('End');
  await expect(page.getByTestId('three-part-ratio-step-parts')).toContainText('2+3+5=10');
  await expect(page.getByTestId('three-part-ratio-step-unit')).toContainText('120÷10=12');
  await expect(page.getByTestId('three-part-ratio-step-shares')).toContainText('2×12=24；3×12=36；5×12=60');
  await expect(page.getByTestId('three-part-ratio-step-check')).toContainText('24+36+60=120');

  await parameter(page, 'total').fill('121');
  await expect(page.getByTestId('three-part-ratio-warning')).toContainText('121÷10=12 余 1');
  await expect(page.getByTestId('three-part-ratio-step-shares')).toContainText('不能按整数份额整分');
  await parameter(page, 'total').fill('108');
  await parameter(page, 'thirdRatioPart').fill('4');
  await expect(page.getByTestId('three-part-ratio-allocation-input')).toContainText('2:3:4');
  await expect(page.getByTestId('three-part-ratio-step-shares')).toContainText('2×12=24；3×12=36；4×12=48');
  await expect(page.getByTestId('three-part-ratio-warning')).toHaveCount(0);
});

test('320px 窄屏可完成三道练习，刷新深链后恢复四个默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['60', '48', '30'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await parameter(page, 'total').fill('121');
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-three-part-ratio-allocation$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(parameter(page, 'total')).toHaveValue('120');
  await expect(parameter(page, 'firstRatioPart')).toHaveValue('2');
  await expect(parameter(page, 'secondRatioPart')).toHaveValue('3');
  await expect(parameter(page, 'thirdRatioPart')).toHaveValue('5');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
