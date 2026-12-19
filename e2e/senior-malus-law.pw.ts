import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-malus-law';
const title = '理想线偏振通过检偏器的马吕斯定律';

function stage(page: Page) {
  return page.getByTestId('malus-law-stage');
}

function angle(page: Page) {
  return page.getByRole('slider', { name: '偏振方向夹角 θ' });
}

function intensity(page: Page) {
  return page.getByRole('slider', { name: '入射强度 I₀' });
}

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test.describe('senior Malus law', () => {
  test('默认读数和图形无障碍名称正确', async ({ page }) => {
    await page.goto(topicUrl);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(angle(page)).toHaveValue('45');
    await expect(intensity(page)).toHaveValue('100');
    await expect(stage(page)).toHaveAttribute('data-angle-deg', '45.000000');
    await expect(stage(page)).toHaveAttribute('data-transmission-fraction', '0.50000000');
    await expect(stage(page)).toHaveAttribute('data-transmitted-intensity', '50.00000000');
    await expect(page.getByTestId('malus-law-readouts')).toContainText('45°');
    await expect(page.getByTestId('malus-law-readouts')).toContainText('0.707');
    await expect(page.getByTestId('malus-law-readouts')).toContainText('50.0%');
    await expect(page.getByTestId('malus-law-readouts')).toContainText('50.0');
    await expect(stage(page).getByRole('img')).toHaveAttribute('aria-label', /夹角 45 度；入射强度 100\.0，透射强度 50\.0，透射率 50\.0%/);
  });

  test('0、45、90 度关键角度按 cos²θ 更新透射率和强度', async ({ page }) => {
    await page.goto(topicUrl);
    const visual = stage(page).getByRole('img');
    await angle(page).press('Home');
    await expect(stage(page)).toHaveAttribute('data-transmission-fraction', '1.00000000');
    await expect(stage(page)).toHaveAttribute('data-transmitted-intensity', '100.00000000');
    await expect(page.getByTestId('malus-law-readouts')).toContainText('100.0%');
    await expect(visual).toHaveAttribute('aria-label', /夹角 0 度；.*透射强度 100\.0，透射率 100\.0%/);

    await angle(page).fill('45');
    await expect(stage(page)).toHaveAttribute('data-transmission-fraction', '0.50000000');
    await expect(stage(page)).toHaveAttribute('data-transmitted-intensity', '50.00000000');
    await expect(page.getByTestId('malus-law-readouts')).toContainText('50.0%');

    await angle(page).press('End');
    await expect(stage(page)).toHaveAttribute('data-angle-deg', '90.000000');
    await expect(stage(page)).toHaveAttribute('data-transmission-fraction', '0.00000000');
    await expect(stage(page)).toHaveAttribute('data-transmitted-intensity', '0.00000000');
    await expect(page.getByTestId('malus-law-readouts')).toContainText('0.0%');
    await expect(visual).toHaveAttribute('aria-label', /夹角 90 度；.*透射强度 0\.0，透射率 0\.0%/);
    await expect(stage(page).getByTestId('malus-transmitted-ray')).toHaveCount(0);
  });

  test('讲解进度改变视觉步骤且不伪装成物理时间', async ({ page }) => {
    await page.goto(topicUrl);
    const progress = page.getByRole('slider', { name: '动画进度' });
    await expect(stage(page)).toHaveAttribute('data-step', '0');
    await expect(stage(page)).toContainText('进度是讲解步骤，不表示光传播的物理时间');
    await progress.fill('0.5');
    await expect(stage(page)).toHaveAttribute('data-step', '1');
    await expect(stage(page)).toContainText('投影');
    await progress.fill('1');
    await expect(stage(page)).toHaveAttribute('data-step', '2');
    await expect(stage(page)).toContainText('I / I₀ = cos²θ');
  });

  test('入射强度与角度联动，重置恢复全部默认值', async ({ page }) => {
    await page.goto(topicUrl);
    await intensity(page).fill('160');
    await angle(page).fill('45');
    await expect(stage(page)).toHaveAttribute('data-transmitted-intensity', '80.00000000');
    await expect(page.getByTestId('malus-law-readouts')).toContainText('80.0');

    await angle(page).press('End');
    await expect(stage(page)).toHaveAttribute('data-transmitted-intensity', '0.00000000');
    await intensity(page).press('Home');
    await expect(intensity(page)).toHaveValue('20');
    await expect(stage(page)).toHaveAttribute('data-transmitted-intensity', '0.00000000');

    await page.getByRole('button', { name: '重置动画和参数' }).click();
    await expect(angle(page)).toHaveValue('45');
    await expect(intensity(page)).toHaveValue('100');
    await expect(stage(page)).toHaveAttribute('data-transmitted-intensity', '50.00000000');
    await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
  });

  test('三道练习可提交正确答案并清空答案', async ({ page }) => {
    await page.goto(topicUrl);
    const questions = page.locator('.practice-question');
    const answers = page.getByRole('textbox', { name: '练习答案' });
    await expect(questions).toHaveCount(3);
    for (const [index, answer] of ['100%', '50', '电场在透振轴上的投影为零'].entries()) {
      await answers.nth(index).fill(answer);
      await questions.nth(index).getByRole('button', { name: '检查答案' }).click();
      await expect(questions.nth(index).locator('.practice-feedback')).toContainText('答对了');
    }
    await questions.nth(1).getByRole('button', { name: '清空练习答案' }).click();
    await expect(answers.nth(1)).toHaveValue('');
    await expect(questions.nth(1).locator('.practice-feedback')).toHaveCount(0);
  });

  test('320/390px 窄屏舞台可 Tab 聚焦、键盘横移且图形无障碍', async ({ page }) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(topicUrl);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `页面宽度 ${width}`).toBeLessThanOrEqual(width);
      const animationStage = page.getByRole('region', { name: /马吕斯定律交互示意图/ });
      await tabUntilFocused(page, animationStage);
      await expect(animationStage).toBeFocused();
      await expect(animationStage).toHaveCSS('outline-style', 'solid');
      const dimensions = await animationStage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
      expect(dimensions.scrollWidth, `舞台宽度 ${width}`).toBeGreaterThan(dimensions.clientWidth);
      await page.keyboard.press('ArrowRight');
      await expect.poll(() => animationStage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
      await page.keyboard.press('ArrowLeft');
      await expect.poll(() => animationStage.evaluate((element) => element.scrollLeft)).toBe(0);
      await expect(animationStage.getByRole('img')).toHaveAttribute('role', 'img');
      await expect(animationStage.getByRole('img')).toHaveAttribute('aria-label', /马吕斯定律理想检偏器示意图/);
    }
  });
});
