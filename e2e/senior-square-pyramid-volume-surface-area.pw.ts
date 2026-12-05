import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-square-pyramid-volume-surface-area';
const title = '正四棱锥的体积与表面积';

async function openTopic(page: Page): Promise<void> {
  await page.goto(topicUrl);
  await expect(page).toHaveURL(/senior-square-pyramid-volume-surface-area/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
}

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('正四棱锥动画舞台在 Tab 顺序中不可达');
}

test.describe('senior square pyramid volume and surface area', () => {
  test('目录入口、草稿状态与默认公式值可见', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const topicLink = page.getByRole('link', { name: title }).first();
    await expect(topicLink).toBeVisible();
    await topicLink.click();
    await expect(page).toHaveURL(/senior-square-pyramid-volume-surface-area/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('math').first()).toBeVisible();
    await expect(page.getByTestId('square-pyramid-slant-height')).toContainText('5.00 cm');
    await expect(page.getByTestId('square-pyramid-volume')).toContainText('48.00 cm³');
    await expect(page.getByTestId('square-pyramid-lateral-area')).toContainText('60.00 cm²');
    await expect(page.getByTestId('square-pyramid-total-area')).toContainText('96.00 cm²');
  });

  test('底面边长和垂直高的上下界联动更新斜高与面积', async ({ page }) => {
    await openTopic(page);
    const side = page.getByRole('slider', { name: '底面边长 a' });
    const height = page.getByRole('slider', { name: '垂直高 h' });
    await expect(side).toHaveValue('6');
    await expect(side).toHaveAttribute('min', '1');
    await expect(side).toHaveAttribute('max', '10');
    await expect(height).toHaveValue('4');
    await expect(height).toHaveAttribute('min', '1');
    await expect(height).toHaveAttribute('max', '10');

    await side.focus();
    await page.keyboard.press('Home');
    await expect(side).toHaveValue('1');
    await expect(page.getByTestId('square-pyramid-slant-height')).toContainText('4.03 cm');
    await expect(page.getByTestId('square-pyramid-total-area')).toContainText('9.06 cm²');
    await height.focus();
    await page.keyboard.press('End');
    await expect(height).toHaveValue('10');
    await expect(page.getByTestId('square-pyramid-slant-height')).toContainText('10.01 cm');

    await side.focus();
    await page.keyboard.press('End');
    await expect(side).toHaveValue('10');
    await expect(page.getByTestId('square-pyramid-total-area')).toContainText('323.61 cm²');
    await height.focus();
    await page.keyboard.press('Home');
    await expect(height).toHaveValue('1');
    await expect(page.getByTestId('square-pyramid-slant-height')).toContainText('5.10 cm');
  });

  test('进度 0/50/100 按相似比显示 p³ 体积', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openTopic(page);
    const progress = page.getByRole('slider', { name: '动画进度' });
    const current = page.getByTestId('square-pyramid-current');
    const currentVolume = page.getByTestId('square-pyramid-current-volume');

    await progress.fill('0');
    await expect(currentVolume).toHaveCount(0);
    await expect(current).toContainText('0% · 当前体积 0.00 cm³');
    await expect(page.getByRole('region', { name: /正四棱锥体积与表面积二维示意动画/ })).toContainText('p³');

    await progress.fill('0.5');
    await expect(currentVolume).toBeVisible();
    await expect(current).toContainText('50% · 当前体积 6.00 cm³');
    await expect(page.getByRole('img', { name: /进度 50%.*相似小锥当前体积 6\.00/ })).toBeVisible();
    await expect(page.getByTestId('square-pyramid-current-section')).toBeVisible();

    await progress.fill('1');
    await expect(current).toContainText('100% · 当前体积 48.00 cm³');
    await expect(page.getByRole('img', { name: /进度 100%.*相似小锥当前体积 48\.00/ })).toBeVisible();
  });

  test('播放暂停、重置和可验证练习有效', async ({ page }) => {
    await openTopic(page);
    const side = page.getByRole('slider', { name: '底面边长 a' });
    const height = page.getByRole('slider', { name: '垂直高 h' });
    const progress = page.getByRole('slider', { name: '动画进度' });
    await side.focus();
    await page.keyboard.press('End');
    await height.focus();
    await page.keyboard.press('End');
    await progress.fill('1');
    await page.getByRole('button', { name: '播放动画' }).click();
    await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
    await page.getByRole('button', { name: '暂停动画' }).click();
    await page.getByRole('button', { name: '重置动画和参数' }).click();
    await expect(side).toHaveValue('6');
    await expect(height).toHaveValue('4');
    await expect(progress).toHaveValue('0');
    await expect(page.getByTestId('square-pyramid-current-volume')).toHaveCount(0);

    const question = page.locator('.practice-question').first();
    await expect(question).toContainText('求总表面积');
    await question.getByRole('textbox', { name: '练习答案' }).fill('96 cm²');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });

  test('320px 和 390px 窄屏无页面溢出，舞台可键盘横移且控件可达', async ({ page }) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 850 });
      await openTopic(page);
      expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
      const stage = page.getByRole('region', { name: /正四棱锥体积与表面积二维示意动画/ });
      await tabUntilFocused(page, stage);
      await expect(stage).toBeFocused();
      await expect(stage).toHaveCSS('outline-style', 'solid');
      const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
      expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
      await page.keyboard.press('ArrowRight');
      await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
      await page.keyboard.press('ArrowLeft');
      await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);

      const progress = page.getByRole('slider', { name: '动画进度' });
      await progress.focus();
      await page.keyboard.press('End');
      await expect(progress).toHaveValue('1');
      await page.getByRole('button', { name: '播放动画' }).focus();
      await page.keyboard.press('Enter');
      await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
      await page.getByRole('button', { name: '暂停动画' }).focus();
      await page.keyboard.press('Space');
      await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
      await page.getByRole('button', { name: '重置动画和参数' }).focus();
      await page.keyboard.press('Enter');
      await expect(progress).toHaveValue('0');
    }
  });
});
