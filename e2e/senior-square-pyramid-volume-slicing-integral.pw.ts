import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const url = '/#/topic/senior-square-pyramid-volume-slicing-integral';
const title = '正四棱锥体积：截面积积分';

async function open(page: Page) {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
}

async function tabUntilFocused(page: Page, target: Locator) {
  for (let n = 0; n < 120; n += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('正四棱锥积分舞台在 Tab 顺序中不可达');
}

test.describe('正四棱锥体积：截面积积分', () => {
  test('首页入口、草稿状态、公式和默认积分结果', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('57');
    await page.getByRole('link', { name: title }).first().click();
    await expect(page).toHaveURL(/senior-square-pyramid-volume-slicing-integral/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('math').first()).toBeVisible();
    await expect(page.locator('.katex-error')).toHaveCount(0);
    await expect(page.getByRole('slider', { name: '底面边长 a' })).toHaveValue('6');
    await expect(page.getByRole('slider', { name: '垂直高 h' })).toHaveValue('4');
    await expect(page.getByTestId('integral-area')).toContainText('36.00 cm²');
    await expect(page.getByTestId('integral-accumulated')).toContainText('0.00 cm³');
    await expect(page.getByTestId('integral-total')).toContainText('a²h/3 = 48.00 cm³');
  });

  test('进度依次显示平行薄片、累计积分及端点结果', async ({ page }) => {
    await open(page);
    const progress = page.getByRole('slider', { name: '讲解进度' });
    await expect(page.getByTestId('integral-equation')).toHaveAttribute('visibility', 'hidden');
    await progress.fill('0.5');
    await expect(page.getByTestId('integral-slice').first()).toBeVisible();
    await expect(page.getByTestId('integral-area')).toContainText('9.00 cm²');
    await expect(page.getByTestId('integral-accumulated')).toContainText('42.00 cm³');
    await expect(page.getByRole('slider', { name: '讲解进度' })).toHaveAttribute('aria-valuetext', /第 2 步，共 3 步：累积截面积到当前高度/);
    await progress.fill('0.8');
    await expect(page.getByTestId('integral-equation')).toHaveAttribute('visibility', 'visible');
    await expect(page.getByRole('slider', { name: '讲解进度' })).toHaveAttribute('aria-valuetext', /第 3 步，共 3 步/);
    await progress.fill('1');
    await expect(page.getByTestId('integral-area')).toContainText('0.00 cm²');
    await expect(page.getByTestId('integral-accumulated')).toContainText('48.00 cm³');
  });

  test('改变边长与垂直高后截面积及体积同步更新', async ({ page }) => {
    await open(page);
    await page.getByRole('slider', { name: '讲解进度' }).fill('0.5');
    await page.getByRole('slider', { name: '底面边长 a' }).fill('10');
    await page.getByRole('slider', { name: '垂直高 h' }).fill('8');
    await expect(page.getByTestId('integral-parameters')).toContainText('a = 10.00 cm，h = 8.00 cm');
    await expect(page.getByTestId('integral-area')).toContainText('25.00 cm²');
    await expect(page.getByTestId('integral-accumulated')).toContainText('233.33 cm³');
    await expect(page.getByTestId('integral-total')).toContainText('a²h/3 = 266.67 cm³');
  });

  test('讲解控制可重置，320px 舞台可聚焦并用键盘横移', async ({ page }) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 850 });
      await open(page);
      await expect(page.getByRole('heading', { name: '正四棱锥截面积积分讲解', level: 2 })).toBeVisible();
      await expect(page.getByRole('combobox', { name: '讲解速度' })).toBeVisible();
      expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
      const stage = page.getByRole('region', { name: '正四棱锥截面积积分动画' });
      await tabUntilFocused(page, stage);
      await expect(stage).toBeFocused();
      const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
      expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
      await page.keyboard.press('ArrowRight');
      await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
      await page.keyboard.press('ArrowLeft');
      await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
      await page.getByRole('button', { name: '开始正四棱锥积分讲解' }).click();
      await expect(page.getByRole('button', { name: '暂停正四棱锥积分讲解' })).toBeVisible();
      await page.getByRole('button', { name: '暂停正四棱锥积分讲解' }).click();
      await page.getByRole('slider', { name: '讲解进度' }).fill('0.8');
      await page.getByRole('button', { name: '重置动画和参数' }).click();
      await expect(page.getByRole('slider', { name: '讲解进度' })).toHaveValue('0');
      await expect(page.getByRole('slider', { name: '底面边长 a' })).toHaveValue('6');
      await expect(page.getByTestId('integral-total')).toContainText('48.00 cm³');
    }
  });
});
