import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-linear-inequality';
const title = '数字系数一元一次不等式与数轴解集';

const relationCases = [
  { relation: '<', positive: 'x < 2', positiveDirection: 'left', positiveEndpoint: 'open', negative: 'x > −2', negativeDirection: 'right', negativeEndpoint: 'open' },
  { relation: '≤', positive: 'x ≤ 2', positiveDirection: 'left', positiveEndpoint: 'closed', negative: 'x ≥ −2', negativeDirection: 'right', negativeEndpoint: 'closed' },
  { relation: '>', positive: 'x > 2', positiveDirection: 'right', positiveEndpoint: 'open', negative: 'x < −2', negativeDirection: 'left', negativeEndpoint: 'open' },
  { relation: '≥', positive: 'x ≥ 2', positiveDirection: 'right', positiveEndpoint: 'closed', negative: 'x ≤ −2', negativeDirection: 'left', negativeEndpoint: 'closed' },
] as const;

test.describe('junior linear inequality', () => {
  test('首页入口、默认负系数翻转、数轴延后显示和来源草稿状态正确', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.getByText('当前已有 16 个范围明确的专题')).toBeVisible();
    await expect(page.locator('.curriculum-note').filter({ hasText: '当前 16 条内容仍为草稿' })).toBeVisible();
    await page.locator('a[href*="junior-linear-inequality"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-linear-inequality$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax.*2\.7/i })).toBeVisible();

    const stage = page.getByTestId('junior-linear-inequality-stage');
    await expect(stage.getByTestId('junior-linear-inequality-equation')).toHaveText('−2x + 2 < 6');
    await expect(stage.getByTestId('junior-linear-inequality-ray')).toHaveCount(0);
    await expect(stage.getByRole('img')).toHaveAttribute('aria-label', /负数.*反向.*讲解进度/);
    await expect(page.getByRole('slider', { name: '讲解进度' })).toHaveAttribute('aria-valuetext', /第 1 步，共 4 步/);
  });

  test('正负系数下四种关系符方向、端点与重置均正确', async ({ page }) => {
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-linear-inequality-stage');
    const equation = stage.getByTestId('junior-linear-inequality-equation');
    const coefficientGroup = page.getByRole('group', { name: '系数 a（不取 0）' });
    const relationGroup = page.getByRole('group', { name: '不等号' });
    const progress = page.getByRole('slider', { name: '讲解进度' });

    await page.locator('#parameter-b').fill('0');
    await page.locator('#parameter-c').fill('2');
    await progress.fill('1');

    await coefficientGroup.getByRole('button', { name: '1', exact: true }).click();
    for (const item of relationCases) {
      await relationGroup.getByRole('button', { name: item.relation, exact: true }).click();
      await expect(equation).toHaveText(item.positive);
      await expect(stage.getByTestId('junior-linear-inequality-ray')).toHaveAttribute('data-direction', item.positiveDirection);
      await expect(stage.getByTestId('junior-linear-inequality-endpoint')).toHaveAttribute('data-endpoint-type', item.positiveEndpoint);
    }

    await coefficientGroup.getByRole('button', { name: '−1', exact: true }).click();
    for (const item of relationCases) {
      await relationGroup.getByRole('button', { name: item.relation, exact: true }).click();
      await expect(equation).toHaveText(item.negative);
      await expect(stage.getByTestId('junior-linear-inequality-ray')).toHaveAttribute('data-direction', item.negativeDirection);
      await expect(stage.getByTestId('junior-linear-inequality-endpoint')).toHaveAttribute('data-endpoint-type', item.negativeEndpoint);
    }

    await page.getByRole('button', { name: '重置动画和参数' }).click();
    await expect(progress).toHaveValue('0');
    await expect(page.locator('#parameter-b')).toHaveValue('2');
    await expect(page.locator('#parameter-c')).toHaveValue('6');
    await expect(coefficientGroup.getByRole('button', { name: '−2', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await expect(relationGroup.getByRole('button', { name: '<', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await expect(equation).toHaveText('−2x + 2 < 6');
    await expect(stage.getByTestId('junior-linear-inequality-ray')).toHaveCount(0);
  });

  test('320px 窄屏舞台可横向查看但页面不溢出，练习可提交且深链刷新稳定', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    const stage = page.getByTestId('junior-linear-inequality-stage');
    await expect(stage).toBeVisible();
    expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('x≤4');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');

    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/junior-linear-inequality$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.locator('#parameter-b')).toHaveValue('2');
    await expect(page.locator('#parameter-c')).toHaveValue('6');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
