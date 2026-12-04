import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-ohms-law';
const title = '欧姆定律与简单电路';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('欧姆定律电压、电阻控件按 Tab 顺序可键盘调整并同步读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const voltage = page.getByRole('slider', { name: '电压 U' });
  const resistance = page.getByRole('slider', { name: '电阻 R' });
  const readouts = page.locator('.ohms-readouts');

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
  await expect(voltage).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(voltage).toHaveValue('5.5');
  await expect(readouts).toContainText('5.5 V');
  await expect(readouts).toContainText('0.28 A');
  await page.keyboard.press('Tab');
  await expect(resistance).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(resistance).toHaveValue('25');
  await expect(readouts).toContainText('25 Ω');
  await expect(readouts).toContainText('0.22 A');
  await expect(page.getByRole('img', { name: /电压 5\.5 伏，电阻 25 欧姆，电流 0\.22 安培/ })).toBeVisible();
});

test('欧姆定律播放、暂停和重置响应 Enter/Space 并恢复默认参数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const voltage = page.getByRole('slider', { name: '电压 U' });
  const resistance = page.getByRole('slider', { name: '电阻 R' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });

  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await voltage.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(voltage).toHaveValue('5.5');
  await resistance.focus();
  await page.keyboard.press('ArrowRight');
  await expect(resistance).toHaveValue('25');
  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(voltage).toHaveValue('6');
  await expect(resistance).toHaveValue('20');
  await expect(page.locator('.speed-control select')).toHaveValue('1');
  await expect(page.getByRole('img', { name: /电压 6\.0 伏，电阻 20 欧姆，电流 0\.30 安培/ })).toBeVisible();
});

test('320px 窄屏欧姆电路图不增加 Tab 停靠点且页面无横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  const image = page.getByRole('img', { name: /欧姆定律简单电路：电压 6\.0 伏，电阻 20 欧姆，电流 0\.30 安培/ });
  await expect(image).toBeVisible();
  await expect(image).not.toHaveAttribute('tabindex');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const play = page.getByRole('button', { name: '播放动画' });
  const controls = [
    page.getByRole('button', { name: '重置动画和参数' }),
    page.getByRole('combobox', { name: '播放速度' }),
    page.getByRole('slider', { name: '动画进度' }),
    page.getByRole('slider', { name: '电压 U' }),
    page.getByRole('slider', { name: '电阻 R' }),
  ];
  await tabUntilFocused(page, play);
  for (const control of controls) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }
});
