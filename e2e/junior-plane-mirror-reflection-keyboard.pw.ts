import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-plane-mirror-reflection';
const title = '平面镜的光反射定律';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('平面镜反射共享控制器与入射角按 Tab 顺序可键盘操作', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.locator('.speed-control select');
  const progress = page.getByRole('slider', { name: '动画进度' });
  const incidentAngle = page.getByRole('slider', { name: '入射角 θᵢ' });

  await tabUntilFocused(page, play);
  await expect(play).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(reset).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(speed).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(speed).toHaveValue('1.5');
  await page.keyboard.press('Tab');
  await expect(progress).toBeFocused();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
  await page.keyboard.press('Tab');
  await expect(incidentAngle).toBeFocused();
  await expect(incidentAngle).toHaveCSS('outline-style', 'solid');
  await expect(incidentAngle).toHaveCSS('outline-width', '2px');
  await page.keyboard.press('ArrowRight');
  await expect(incidentAngle).toHaveValue('45');
  await expect(page.getByRole('img', { name: /入射角相对法线为 45 度，反射角为 45 度/ })).toBeVisible();
  await expect(page.locator('.reflection-equation')).toContainText('θᵣ = θᵢ = 45°');
});

test('平面镜反射播放、暂停与重置响应 Enter 和 Space', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.locator('.speed-control select');
  const progress = page.getByRole('slider', { name: '动画进度' });
  const incidentAngle = page.getByRole('slider', { name: '入射角 θᵢ' });

  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.focus();
  await page.keyboard.press('ArrowDown');
  await expect(speed).toHaveValue('1.5');
  await incidentAngle.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(incidentAngle).toHaveValue('35');
  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(incidentAngle).toHaveValue('40');
  await expect(page.getByRole('img', { name: /入射角相对法线为 40 度，反射角为 40 度/ })).toBeVisible();
});

test('320px 窄屏平面镜反射图自适应且无页面横向溢出，图形不增加 Tab 停靠点', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  const image = page.getByRole('img', { name: /平面镜反射示意：入射角相对法线为 40 度，反射角为 40 度/ });
  await expect(image).toBeVisible();
  await expect(image).not.toHaveAttribute('tabindex');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const play = page.getByRole('button', { name: '播放动画' });
  const controls = [
    page.getByRole('button', { name: '重置动画和参数' }),
    page.locator('.speed-control select'),
    page.getByRole('slider', { name: '动画进度' }),
    page.getByRole('slider', { name: '入射角 θᵢ' }),
  ];
  await tabUntilFocused(page, play);
  for (const control of controls) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }
});
