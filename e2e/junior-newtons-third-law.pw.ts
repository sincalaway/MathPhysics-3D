import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const title = '牛顿第三定律：相互作用中的一对力';
const topicPath = '/#/topic/junior-newtons-third-law';
const readout = (page: import('@playwright/test').Page) => page.getByTestId('third-law-readout');
const parameter = (page: import('@playwright/test').Page, label: string) => page.getByRole('slider', { name: label });

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页目录统计 96 条/44 项，第三定律主题保留草稿标记', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-newtons-third-law$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('相互作用力等大反向但作用在不同物体，滑块仅改变共同大小', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(readout(page)).toContainText('-20 N');
  await expect(readout(page)).toContainText('+20 N');
  await expect(readout(page)).toContainText('各自作用于不同物体');
  await expect(readout(page)).toContainText('分别画，不相消');
  await expect(page.getByRole('img', { name: /A 对 B 的力为 \+20 牛，作用在 B 上；B 对 A 的力为 -20 牛，作用在 A 上/ })).toBeVisible();
  await expect(page.getByTestId('third-law-force-on-a')).toHaveAttribute('x2', '270');
  await expect(page.getByTestId('third-law-force-on-b')).toHaveAttribute('x2', '370');

  await parameter(page, '相互作用力大小 F').fill('50');
  await expect(readout(page)).toContainText('-50 N');
  await expect(readout(page)).toContainText('+50 N');
  await expect(page.getByTestId('third-law-force-on-a')).toHaveAttribute('x2', '222');
  await expect(page.getByTestId('third-law-force-on-b')).toHaveAttribute('x2', '418');

  await parameter(page, '相互作用力大小 F').fill('0');
  await expect(readout(page)).toContainText('0 N');
  await expect(readout(page)).toContainText('+0 N');
  await expect(page.getByTestId('third-law-force-on-a')).toHaveCount(0);
  await expect(page.getByTestId('third-law-force-on-b')).toHaveCount(0);
  await parameter(page, '动画进度').press('End');
  await expect(page.getByTestId('third-law-step')).toContainText('讲解步骤 4/4');
});

test('320px 窄屏无页面溢出，三道练习可答，刷新恢复主题默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expectNoPageOverflow(page, 320);
  await expect(page.getByText(/不据此推断加速度相同或合力为零/)).toBeVisible();
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['12', '向左', '不是'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-newtons-third-law$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(parameter(page, '相互作用力大小 F')).toHaveValue('20');
  await expectNoPageOverflow(page, 320);
});
