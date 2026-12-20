import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-brewster-angle';
const title = '布儒斯特角与反射光的偏振';

function stage(page: Page) {
  return page.getByTestId('brewster-angle-stage');
}

function incidence(page: Page) {
  return page.getByRole('slider', { name: '入射角 θᵢ' });
}

function refractiveIndex(page: Page) {
  return page.getByRole('slider', { name: '另一侧介质折射率 n₂' });
}

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test.describe('senior Brewster angle', () => {
  test('默认入射、反射、折射与近似布儒斯特角读数清晰', async ({ page }) => {
    await page.goto(topicUrl);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(incidence(page)).toHaveValue('56.659');
    await expect(refractiveIndex(page)).toHaveValue('1.52');
    await expect(stage(page)).toHaveAttribute('data-incidence-angle-deg', '56.659');
    await expect(stage(page)).toHaveAttribute('data-brewster-angle-deg', '56.659');
    await expect(stage(page)).toHaveAttribute('data-angle-difference-deg', '-0.000293');
    await expect(stage(page)).toHaveAttribute('data-refraction-angle-deg', '33.341');
    await expect(stage(page)).toHaveAttribute('data-brewster-near', 'true');
    await expect(stage(page)).toHaveAttribute('data-rays-approximately-perpendicular', 'true');
    await expect(page.getByTestId('brewster-angle-readouts')).toContainText('33.341°');
    await expect(page.getByTestId('brewster-angle-status')).toContainText('精确 θᵢ=θB 处');
    await expect(page.getByTestId('brewster-angle-status')).toContainText('非偏振入射');
    await expect(stage(page).getByRole('img')).toHaveAttribute('aria-label', /角差 0\.000293 度.*角度分辨率内接近 Brewster 条件/);
  });

  test('调整介质后重算布儒斯特角与 Snell 折射角', async ({ page }) => {
    await page.goto(topicUrl);
    await refractiveIndex(page).fill('1.33');
    await expect(stage(page)).toHaveAttribute('data-brewster-angle-deg', '53.061');
    await expect(stage(page)).toHaveAttribute('data-brewster-near', 'false');
    await incidence(page).fill('53.061');
    await expect(stage(page)).toHaveAttribute('data-refraction-angle-deg', '36.939');
    await expect(stage(page)).toHaveAttribute('data-brewster-near', 'true');
    await expect(stage(page)).toHaveAttribute('data-rays-approximately-perpendicular', 'true');
  });

  test('离开近似布儒斯特条件时不声称偏振状态已计算', async ({ page }) => {
    await page.goto(topicUrl);
    await incidence(page).fill('40');
    await expect(stage(page)).toHaveAttribute('data-brewster-near', 'false');
    await expect(stage(page).getByTestId('brewster-reflected-ray')).toBeVisible();
    await expect(stage(page).getByTestId('brewster-angle-status')).toContainText('不计算此时的偏振状态、反射率或偏振度');
    await expect(stage(page).getByRole('img')).toHaveAttribute('aria-label', /未进入 Brewster 角度分辨率阈值/);
  });

  test('四步讲解与重置控件正常工作', async ({ page }) => {
    await page.goto(topicUrl);
    const progress = page.getByRole('slider', { name: '动画进度' });
    await expect(stage(page)).toHaveAttribute('data-step', '0');
    await progress.fill('0.25');
    await expect(stage(page)).toHaveAttribute('data-step', '1');
    await progress.fill('0.5');
    await expect(stage(page)).toHaveAttribute('data-step', '2');
    await progress.fill('1');
    await expect(stage(page)).toHaveAttribute('data-step', '3');
    await refractiveIndex(page).fill('1.33');
    await incidence(page).fill('53.061');
    await page.getByRole('button', { name: '重置动画和参数' }).click();
    await expect(refractiveIndex(page)).toHaveValue('1.52');
    await expect(incidence(page)).toHaveValue('56.659');
    await expect(progress).toHaveValue('0');
    await expect(stage(page)).toHaveAttribute('data-brewster-near', 'true');
  });

  test('三道练习可正确提交并清空答案', async ({ page }) => {
    await page.goto(topicUrl);
    const questions = page.locator('.practice-question');
    const answers = page.getByRole('textbox', { name: '练习答案' });
    await expect(questions).toHaveCount(3);
    for (const [index, answer] of ['56.7', '33.3', '反射光完全偏振'].entries()) {
      await answers.nth(index).fill(answer);
      await questions.nth(index).getByRole('button', { name: '检查答案' }).click();
      await expect(questions.nth(index).locator('.practice-feedback')).toContainText('答对了');
    }
    await questions.nth(1).getByRole('button', { name: '清空练习答案' }).click();
    await expect(answers.nth(1)).toHaveValue('');
    await expect(questions.nth(1).locator('.practice-feedback')).toHaveCount(0);
  });

  test('320/390px 窄屏舞台可 Tab 聚焦、键盘横移且图形有无障碍名称', async ({ page }) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(topicUrl);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `页面宽度 ${width}`).toBeLessThanOrEqual(width);
      const animationStage = page.getByRole('region', { name: /布儒斯特角与偏振交互示意图/ });
      await tabUntilFocused(page, animationStage);
      await expect(animationStage).toBeFocused();
      await expect(animationStage).toHaveCSS('outline-style', 'solid');
      const dimensions = await animationStage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
      expect(dimensions.scrollWidth, `舞台宽度 ${width}`).toBeGreaterThan(dimensions.clientWidth);
      await page.keyboard.press('ArrowRight');
      await expect.poll(() => animationStage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
      await page.keyboard.press('ArrowLeft');
      await expect.poll(() => animationStage.evaluate((element) => element.scrollLeft)).toBe(0);
      await expect(animationStage.getByRole('img')).toHaveAttribute('aria-label', /布儒斯特角与反射偏振光路图/);
    }
  });
});
