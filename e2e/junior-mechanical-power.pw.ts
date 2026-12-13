import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-mechanical-power';
const title = '恒力与直线位移同向时的平均机械功率';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const readout = (page: import('@playwright/test').Page) => page.getByTestId('mechanical-power-readout');
const progress = (page: import('@playwright/test').Page) => page.getByRole('slider', { name: '动画进度' });

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页显示 112 条知识点和初中物理四十四项，可进入平均机械功率主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-mechanical-power$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认值、公式讲解进度与变更参数的功和平均功率一致', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByText('讲解进度', { exact: true })).toBeVisible();
  await expect(page.getByText('讲解速度', { exact: true })).toBeVisible();
  await expect(page.getByText('时间进度', { exact: true })).toHaveCount(0);
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(parameter(page, 'force')).toHaveValue('20');
  await expect(parameter(page, 'displacement')).toHaveValue('5');
  await expect(parameter(page, 'duration')).toHaveValue('10');
  await expect(readout(page)).toContainText('100 J');
  await expect(readout(page)).toContainText('10 W');
  await expect(page.getByRole('img', { name: /恒力大小 20 牛.*直线位移大小 5\.0 米.*时间间隔 10 秒/ })).toBeVisible();

  await progress(page).press('End');
  await expect(page.getByTestId('mechanical-power-step')).toContainText('讲解步骤 4/4');
  await expect(page.getByTestId('mechanical-power-step')).toContainText('P_avg');

  await parameter(page, 'force').fill('50');
  await parameter(page, 'displacement').fill('10');
  await parameter(page, 'duration').fill('2');
  await expect(readout(page)).toContainText('500 J');
  await expect(readout(page)).toContainText('250 W');
  await expect(page.getByRole('img', { name: /该力做功 500 焦耳，区间平均功率 P_avg 为 250 瓦/ })).toBeVisible();
});

test('零边界、三道练习、320px无横向溢出且刷新恢复参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await page.getByRole('heading', { name: title, level: 1 }).waitFor();
  await expectNoPageOverflow(page, 320);
  await expect(page.getByText(/与直线位移矢量平行同向/)).toBeVisible();
  await expect(page.getByText(/净功率或动能变化率/)).toBeVisible();
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);

  await parameter(page, 'force').fill('0');
  await expect(readout(page)).toContainText('0 W');
  await expect(page.getByRole('img', { name: /零力无方向/ })).toBeVisible();
  await expect(page.getByTestId('mechanical-power-force-arrow')).toHaveCount(0);
  await expect(page.getByTestId('mechanical-power-displacement-arrow')).toHaveCount(1);
  await parameter(page, 'force').fill('20');
  await parameter(page, 'displacement').fill('0');
  await expect(readout(page)).toContainText('0 J');
  await expect(page.getByRole('img', { name: /位移方向未定义/ })).toBeVisible();
  await expect(page.getByTestId('mechanical-power-force-arrow')).toHaveCount(1);
  await expect(page.getByTestId('mechanical-power-displacement-arrow')).toHaveCount(0);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['6', '40', '250'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await parameter(page, 'force').fill('50');
  await parameter(page, 'displacement').fill('10');
  await parameter(page, 'duration').fill('1');
  await expect(readout(page)).toContainText('500 W');
  await page.setViewportSize({ width: 390, height: 844 });
  await expectNoPageOverflow(page, 390);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-mechanical-power$/);
  await expect(parameter(page, 'force')).toHaveValue('20');
  await expect(parameter(page, 'displacement')).toHaveValue('5');
  await expect(parameter(page, 'duration')).toHaveValue('10');
  await expect(progress(page)).toHaveValue('0');
  await expectNoPageOverflow(page, 390);
});
