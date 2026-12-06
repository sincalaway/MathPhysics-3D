import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-universal-gravitation-two-point-masses';
const topicHref = '#/topic/senior-universal-gravitation-two-point-masses';
const title = '两个点质量之间的牛顿万有引力';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

function forceVector(stage: Locator, testId: string) {
  return stage.locator(`.${testId}`).evaluate((element) => ({
    x1: Number(element.getAttribute('x1')),
    x2: Number(element.getAttribute('x2')),
    y1: Number(element.getAttribute('y1')),
    y2: Number(element.getAttribute('y2')),
  }));
}

async function massCenters(stage: Locator) {
  return stage.locator('circle.universal-gravitation-mass').evaluateAll((circles) => circles.map((circle) => Number(circle.getAttribute('cx'))));
}

test('首页高中物理目录可导航到万有引力主题并显示草稿状态', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const catalog = page.locator('#senior-physics-catalog');
  await expect(catalog).toBeVisible();
  const topicLink = catalog.getByRole('link', { name: title });
  await expect(topicLink).toHaveAttribute('href', topicHref);
  await topicLink.click();
  await expect(page).toHaveURL(new RegExp(`${topicUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`));
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('示例内容为草稿，需结合教材版本和可靠来源进行人工审核。')).toBeVisible();
});

test('默认参数计算 F=Gm₁m₂/r² 并以科学记数法显示', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('universal-gravitation-stage');
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('slider', { name: '质量 m₁' })).toHaveValue('5');
  await expect(page.getByRole('slider', { name: '质量 m₂' })).toHaveValue('10');
  await expect(page.getByRole('slider', { name: '距离 r' })).toHaveValue('2');
  await expect(stage).toHaveAttribute('data-force-n', '8.342875e-10');
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', /引力 8\.343e-10 牛顿/);
  await expect(stage).toContainText('F₁₂ = F₂₁ = Gm₁m₂/r² = 8.343e-10 N');
  await expect(stage).toContainText('G = 6.67430×10⁻¹¹ N·m²/kg²');
  await expect(stage).toContainText('等大反向 · 相互吸引');
});

test('参数调整验证质量乘积、距离平方反比和重置恢复默认值', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('universal-gravitation-stage');
  const mass1 = page.getByRole('slider', { name: '质量 m₁' });
  const mass2 = page.getByRole('slider', { name: '质量 m₂' });
  const distance = page.getByRole('slider', { name: '距离 r' });
  await mass1.fill('10');
  await expect(stage).toHaveAttribute('data-force-n', '1.668575e-9');
  await mass2.fill('20');
  await expect(stage).toHaveAttribute('data-force-n', '3.337150e-9');
  await distance.fill('4');
  await expect(stage).toHaveAttribute('data-force-n', '8.342875e-10');
  await expect(stage).toContainText('距离平方因子');
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(mass1).toHaveValue('5');
  await expect(mass2).toHaveValue('10');
  await expect(distance).toHaveValue('2');
  await expect(stage).toHaveAttribute('data-force-n', '8.342875e-10');
});

test('两力分别指向另一点质量且进度不改变质点位置', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('universal-gravitation-stage');
  await expect(stage).toBeVisible();
  const progress = page.getByRole('slider', { name: '讲解进度' });
  await progress.fill('0');
  const atStart = await massCenters(stage);
  const firstForce = await forceVector(stage, 'universal-gravitation-force--one');
  const secondForce = await forceVector(stage, 'universal-gravitation-force--two');
  expect(firstForce.x2).toBeGreaterThan(firstForce.x1);
  expect(secondForce.x2).toBeLessThan(secondForce.x1);
  expect(firstForce.x1).toBeGreaterThan(atStart[0]);
  expect(firstForce.x2).toBeGreaterThan(firstForce.x1);
  expect(secondForce.x1).toBeLessThan(atStart[1]);
  expect(secondForce.x2).toBeLessThan(secondForce.x1);
  expect(firstForce.y1).toBe(firstForce.y2);
  expect(secondForce.y1).toBe(secondForce.y2);
  await progress.fill('1');
  const atEnd = await massCenters(stage);
  expect(atEnd).toEqual(atStart);
  await expect(stage).toHaveAttribute('data-progress', '1.000');
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', /动画进度 100% 只改变讲解箭头的显现长度，不模拟时间/);
});

test('动画进度、播放暂停、重置和键盘操作可用', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const stage = page.getByRole('region', { name: /两点质量万有引力示意图/ });
  await tabUntilFocused(page, stage);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '讲解进度' });
  const mass1 = page.getByRole('slider', { name: '质量 m₁' });
  const mass2 = page.getByRole('slider', { name: '质量 m₂' });
  const distance = page.getByRole('slider', { name: '距离 r' });
  for (const control of [play, reset, speed, progress, mass1, mass2, distance]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }
  await mass1.focus();
  await page.keyboard.press('ArrowRight');
  await expect(mass1).toHaveValue('6');
  await mass2.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(mass2).toHaveValue('9');
  await distance.focus();
  await page.keyboard.press('ArrowRight');
  await expect(distance).toHaveValue('2.1');
  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
  await play.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();
  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(mass1).toHaveValue('5');
  await expect(mass2).toHaveValue('10');
  await expect(distance).toHaveValue('2');
});

test('320 和 390 窄屏示意图可达、可横向滚动且练习可提交', async ({ page }) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(topicUrl);
    const stage = page.getByTestId('universal-gravitation-stage');
    const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
    expect(dimensions.scrollWidth, `视口宽度 ${width}`).toBeGreaterThan(dimensions.clientWidth);
    await stage.focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    await page.keyboard.press('ArrowLeft');
    await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `页面宽度 ${width}`).toBeLessThanOrEqual(width);
    await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);
    const answers = page.getByRole('textbox', { name: '练习答案' });
    await answers.nth(0).fill('0.25');
    await page.getByRole('button', { name: '检查答案' }).nth(0).click();
    await expect(page.locator('.practice-feedback[role="status"]').first()).toContainText('答对了');
  }
});
