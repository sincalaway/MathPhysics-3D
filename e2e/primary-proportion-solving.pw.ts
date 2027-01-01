import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-proportion-solving';
const title = '比例的基本性质与解比例';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('比例主题可从目录打开，交叉相乘和解的读数随参数更新', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-proportion-solving$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('img', { name: /解比例 3:5=6:x.*3×x=5×6=30.*x=30÷3=10/ })).toBeVisible();

  const formula = page.getByRole('math', { name: /公式：a:b=/ });
  await expect(formula).toHaveAttribute('aria-busy', 'false');
  await expect(formula.locator('.katex-error')).toHaveCount(0);
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(page.getByTestId('proportion-stage')).toContainText('第 1 步');
  await progress.press('End');
  await expect(page.getByTestId('proportion-solution')).toHaveText('x = 10');

  await parameter(page, 'a').fill('4');
  await parameter(page, 'b').fill('7');
  await expect(page.getByTestId('proportion-solution')).toHaveText('x = 21/2 = 10.5');
  await parameter(page, 'a').fill('3');
  await parameter(page, 'b').fill('2');
  await parameter(page, 'c').fill('2');
  await expect(page.getByTestId('proportion-solution')).toHaveText('x = 4/3 ≈ 1.333333');
});

test('320px 窄屏可提交三道比例练习，刷新深链后恢复默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['10', '21/2', '4/3'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-proportion-solving$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(parameter(page, 'a')).toHaveValue('3');
  await expect(parameter(page, 'b')).toHaveValue('5');
  await expect(parameter(page, 'c')).toHaveValue('6');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
