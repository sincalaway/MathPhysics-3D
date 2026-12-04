import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-density';
const title = '密度与排水法测体积';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('密度主题共享控制、进度及质量体积滑块按 Tab 顺序可键盘操作', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.locator('.speed-control select');
  const progress = page.getByRole('slider', { name: '动画进度' });
  const mass = page.getByRole('slider', { name: '物体质量 m' });
  const volume = page.getByRole('slider', { name: '物体体积 V' });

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
  await expect(mass).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(mass).toHaveValue('280');
  await page.keyboard.press('Tab');
  await expect(volume).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(volume).toHaveValue('110');
  await expect(page.locator('.density-readouts')).toContainText('110 cm³');
  await expect(page.locator('.density-readouts')).toContainText('2.55 g/cm³');
});

test('播放、暂停和重置可用 Enter/Space，重置保留草稿主题默认参数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const mass = page.getByRole('slider', { name: '物体质量 m' });
  const volume = page.getByRole('slider', { name: '物体体积 V' });
  const progress = page.getByRole('slider', { name: '动画进度' });

  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await mass.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(mass).toHaveValue('260');
  await volume.focus();
  await page.keyboard.press('ArrowRight');
  await expect(volume).toHaveValue('110');
  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(mass).toHaveValue('270');
  await expect(volume).toHaveValue('100');
});

test('320px 窄屏图形自适应且无页面横向溢出，末端控件仍可 Tab 到达', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('img', { name: /密度测量示意/ })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const play = page.getByRole('button', { name: '播放动画' });
  const controls = [
    page.getByRole('button', { name: '重置动画和参数' }),
    page.locator('.speed-control select'),
    page.getByRole('slider', { name: '动画进度' }),
    page.getByRole('slider', { name: '物体质量 m' }),
    page.getByRole('slider', { name: '物体体积 V' }),
  ];
  await tabUntilFocused(page, play);
  for (const control of controls) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }

  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('slider', { name: '物体体积 V' })).toHaveValue('110');
});
