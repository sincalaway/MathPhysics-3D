import { expect, test, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-sphere-surface-area';
const title = '球的表面积：平方关系';

const radius = (page: Page) => page.getByRole('slider', { name: /球面半径 r/ });
const progress = (page: Page) => page.getByRole('slider', { name: '动画进度' });
const readout = (page: Page) => page.getByTestId('sphere-surface-area-readout');

async function openTopic(page: Page) {
  await page.goto(topicUrl);
  await expect(page).toHaveURL(/#\/topic\/senior-sphere-surface-area$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
}

async function expectNoHorizontalOverflow(page: Page, width: number) {
  expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth))).toBeLessThanOrEqual(width);
}

test.describe('senior sphere surface area', () => {
  test('首页入口、草稿、默认 r=3 d=6 与总表面积读数正确', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: title }).first()).toBeVisible();
    await page.getByRole('link', { name: title }).first().click();
    await expect(page).toHaveURL(/#\/topic\/senior-sphere-surface-area$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

    await expect(radius(page)).toHaveAttribute('min', '1');
    await expect(radius(page)).toHaveAttribute('max', '6');
    await expect(radius(page)).toHaveAttribute('step', '0.5');
    await expect(radius(page)).toHaveValue('3');
    await expect(readout(page)).toBeVisible();
    await expect(readout(page)).toContainText('r = 3.00 cm');
    await expect(readout(page)).toContainText('d = 2r = 6.00 cm');
    await expect(page.getByTestId('sphere-total-surface-area')).toContainText('113.10');
    await expect(page.getByTestId('sphere-current-surface-area')).toContainText('不是体积');
  });

  test('半径边界 1 和 6 的直径与表面积随平方关系更新', async ({ page }) => {
    await openTopic(page);
    await radius(page).fill('1');
    await expect(radius(page)).toHaveValue('1');
    await expect(readout(page)).toContainText('d = 2r = 2.00 cm');
    await expect(page.getByTestId('sphere-total-surface-area')).toContainText('12.57');

    await radius(page).fill('6');
    await expect(radius(page)).toHaveValue('6');
    await expect(readout(page)).toContainText('d = 2r = 12.00 cm');
    await expect(page.getByTestId('sphere-total-surface-area')).toContainText('452.39');
  });

  test('进度端点、播放与重置同步覆盖显示和参数', async ({ page }) => {
    await openTopic(page);
    await expect(progress(page)).toHaveValue('0');
    await expect(page.getByTestId('sphere-surface-covered')).toHaveCount(0);
    await expect(page.getByTestId('sphere-current-surface-area')).toContainText('0%');

    await progress(page).fill('0.5');
    await expect(progress(page)).toHaveValue('0.5');
    await expect(page.getByTestId('sphere-surface-covered')).toBeVisible();
    await expect(page.getByTestId('sphere-current-surface-area')).toContainText('50%');
    await expect(page.getByTestId('sphere-total-surface-area')).toContainText('113.10');

    await progress(page).fill('1');
    await expect(progress(page)).toHaveValue('1');
    await expect(page.getByTestId('sphere-current-surface-area')).toContainText('100%');
    await expect(page.getByTestId('sphere-current-surface-area')).toContainText('113.10');
    const outline = page.getByTestId('sphere-surface-outline');
    const covered = page.getByTestId('sphere-surface-covered');
    const centerY = Number(await outline.getAttribute('cy'));
    const visualRadius = Number(await outline.getAttribute('r'));
    expect(Number(await covered.getAttribute('y'))).toBeCloseTo(centerY - visualRadius);
    expect(Number(await covered.getAttribute('height'))).toBeCloseTo(2 * visualRadius);

    await page.getByRole('button', { name: '播放动画' }).click();
    await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
    await page.getByRole('button', { name: /重置动画/ }).click();
    await expect(radius(page)).toHaveValue('3');
    await expect(progress(page)).toHaveValue('0');
    await expect(page.getByTestId('sphere-surface-covered')).toHaveCount(0);
    await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
  });

  test('320px 与 390px 无横向溢出且滑块可键盘聚焦', async ({ page }) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 850 });
      await openTopic(page);
      await expectNoHorizontalOverflow(page, width);
      await expect(radius(page)).toBeVisible();
      await expect(progress(page)).toBeVisible();
      await expect(readout(page)).toBeVisible();

      await radius(page).focus();
      await expect(radius(page)).toBeFocused();
      await page.keyboard.press('Home');
      await expect(radius(page)).toHaveValue('1');
      await progress(page).focus();
      await expect(progress(page)).toBeFocused();
      await page.keyboard.press('End');
      await expect(progress(page)).toHaveValue('1');
    }
  });

  test('两道 π 单位练习均可提交正确答案', async ({ page }) => {
    await openTopic(page);
    const questions = page.locator('.practice-question');
    await expect(questions).toHaveCount(2);

    for (const [index, answer] of ['36π cm²', '100π cm²'].entries()) {
      const question = questions.nth(index);
      await question.getByRole('textbox', { name: '练习答案' }).fill(answer);
      await question.getByRole('button', { name: '检查答案' }).click();
      await expect(question.locator('.practice-feedback')).toContainText('答对了');
    }
  });
});
