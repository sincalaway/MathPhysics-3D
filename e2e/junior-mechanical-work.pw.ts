import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-mechanical-work';
const title = '恒力与直线位移同向时的机械功';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const readout = (page: import('@playwright/test').Page) => page.getByTestId('mechanical-work-readout');
const progress = (page: import('@playwright/test').Page) => page.getByRole('slider', { name: '动画进度' });

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页显示 112 条知识点和初中物理四十四项，可进入机械功主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-mechanical-work$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('机械功默认公式、参数变化、进度累计、零值/上界与播放控制数学正确', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByText('位移进度', { exact: true })).toBeVisible();
  await expect(page.getByText('时间进度', { exact: true })).toHaveCount(0);
  await expect(page.getByText('播放速度', { exact: true })).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(parameter(page, 'force')).toHaveAttribute('min', '0');
  await expect(parameter(page, 'force')).toHaveAttribute('max', '50');
  await expect(parameter(page, 'displacement')).toHaveAttribute('min', '0');
  await expect(parameter(page, 'displacement')).toHaveAttribute('max', '10');
  await expect(parameter(page, 'force')).toHaveValue('20');
  await expect(parameter(page, 'displacement')).toHaveValue('5');
  await expect(readout(page)).toContainText('0.00 m');
  await expect(readout(page)).toContainText('0 J');

  await progress(page).press('End');
  await expect(progress(page)).toHaveValue('1');
  await expect(readout(page)).toContainText('5.00 m');
  await expect(readout(page)).toContainText('100 J');
  await expect(page.locator('svg[aria-label*="当前位置 5.00 米"][aria-label*="该力从起点累积做功 100 焦耳"]')).toBeVisible();

  await parameter(page, 'force').fill('30');
  await parameter(page, 'displacement').fill('10');
  await expect(readout(page)).toContainText('10.00 m');
  await expect(readout(page)).toContainText('300 J');
  await expect(readout(page)).toContainText('30 × 10.00');

  await parameter(page, 'force').fill('0');
  await expect(readout(page)).toContainText('0 J');
  await parameter(page, 'displacement').press('Home');
  await expect(readout(page)).toContainText('0.00 m');
  await expect(readout(page)).toContainText('0 J');
  await expect(page.getByTestId('mechanical-work-object')).toHaveAttribute('x', '62');
  await expect(page.getByText(/起终点重合/)).toBeVisible();
  await parameter(page, 'force').press('End');
  await parameter(page, 'displacement').press('End');
  await expect(readout(page)).toContainText('500 J');
  await expect(readout(page)).toContainText('50 × 10.00');

  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress(page)).toHaveValue('0');
  await expect(parameter(page, 'force')).toHaveValue('20');
  await expect(parameter(page, 'displacement')).toHaveValue('5');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await expect(page.getByText('准备就绪')).toBeVisible();
});

test('320/390px 无页面溢出，三道练习可核对，Hash 刷新恢复默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expectNoPageOverflow(page, 320);
  await expect(page.getByText(/仅讨论恒力大小 F≥0/)).toBeVisible();
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await answers.nth(0).fill('0');
  await page.getByRole('button', { name: '检查答案' }).nth(0).click();
  await expect(page.getByText('再想一想')).toBeVisible();
  for (const [index, answer] of ['48', '0', '500'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.setViewportSize({ width: 390, height: 844 });
  await expectNoPageOverflow(page, 390);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-mechanical-work$/);
  await expect(parameter(page, 'force')).toHaveValue('20');
  await expect(parameter(page, 'displacement')).toHaveValue('5');
  await expect(progress(page)).toHaveValue('0');
  await expectNoPageOverflow(page, 390);
});
