import { expect, test } from '@playwright/test';

const topicPath = '/#/topic/senior-elastic-collision-1d';
const title = '动量与动能守恒：一维理想弹性碰撞';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('首页显示 85 条记录、7 条高中物理，并可进入弹性碰撞主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText('85');
  await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText('07');
  await expect(page.locator('#senior-physics-catalog')).toContainText('高中物理 · 首批七项');
  const topicLink = page.locator('#senior-physics-catalog').getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/senior-elastic-collision-1d$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('默认参数联动显示两种守恒量、相对速度反向和不模拟接触的边界', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.fill('0.5');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /步骤 2\/3.*碰后物体1速度 -2\.2 米每秒，物体2速度 \+3\.8 米每秒.*相对速度由 \+6\.0 变为 -6\.0/);
  await expect(page.getByText('7.00 kg·m/s')).toHaveCount(2);
  await expect(page.getByText('26.50 J')).toHaveCount(2);
  await expect(page.getByText('+6.0 m/s')).toBeVisible();
  await expect(page.getByText('-6.0 m/s')).toBeVisible();
  await expect(page.getByText(/不依据位置判断是否接触或追及/)).toBeVisible();

  await progress.press('End');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /步骤 3\/3.*相对速度由 \+6\.0 变为 -6\.0/);
  await expect(page.getByText('v₁′−v₂′ = −(u₁−u₂)')).toBeVisible();
});

test('等质量边界交换速度；三道带符号碰撞练习均可提交', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await parameter(page, 'mass1Kg').fill('1');
  await parameter(page, 'mass2Kg').fill('1');
  await parameter(page, 'velocity1Before').fill('7');
  await parameter(page, 'velocity2Before').fill('-2');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /碰后物体1速度 -2\.0 米每秒，物体2速度 \+7\.0 米每秒.*相对速度由 \+9\.0 变为 -9\.0/);
  await expect(page.locator('.elastic-readouts')).toContainText('5.00 kg·m/s');
  await expect(page.locator('body').evaluate((element) => element.scrollWidth)).resolves.toBeLessThanOrEqual(320);
  await expect(page.locator('.animation-viewport')).toBeVisible();

  for (const [id, answer] of [
    ['senior-elastic-collision-1d-1', '-2.2'],
    ['senior-elastic-collision-1d-2', '7'],
    ['senior-elastic-collision-1d-3', '-3.6'],
  ]) {
    const form = page.locator('form').filter({ has: page.locator(`#answer-${id}`) });
    await form.getByLabel('练习答案').fill(answer);
    await form.getByRole('button', { name: '检查答案' }).click();
    await expect(form.getByRole('status')).toContainText('答对了');
  }
});
