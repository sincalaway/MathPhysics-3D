import { expect, test, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-regular-tetrahedron';
const title = '正四面体的表面积、高与体积';

const edge = (page: Page) => page.getByRole('slider', { name: /边长 a/ });
const progress = (page: Page) => page.getByRole('slider', { name: '动画进度' });
const readout = (page: Page) => page.getByTestId('regular-tetrahedron-readout');

async function expectNoHorizontalOverflow(page: Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test.describe('senior regular tetrahedron', () => {
  test('首页入口、标题、默认参数与表面积高度体积读数可访问', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: title }).first()).toBeVisible();
    await page.getByRole('link', { name: title }).first().click();
    await expect(page).toHaveURL(/#\/topic\/senior-regular-tetrahedron$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

    await expect(edge(page)).toHaveAttribute('min', '1');
    await expect(edge(page)).toHaveAttribute('max', '8');
    await expect(edge(page)).toHaveValue('4');
    await expect(page.getByText('边长 a', { exact: false }).first()).toBeVisible();
    await expect(readout(page)).toBeVisible();
    await expect(page.getByTestId('tetrahedron-face-area')).toContainText('6.93');
    await expect(page.getByTestId('tetrahedron-total-area')).toContainText('27.71');
    await expect(page.getByTestId('tetrahedron-height')).toContainText('3.27');
    await expect(page.getByTestId('tetrahedron-volume')).toContainText('7.54');
    await expect(page.getByRole('slider', { name: '动画进度' })).toBeVisible();
    await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
    await expect(page.getByRole('button', { name: /重置动画/ })).toBeVisible();
  });

  test('边长 1–8 端点与体积按相似比缩放而非线性进度', async ({ page }) => {
    await page.goto(topicUrl);
    await edge(page).fill('1');
    await expect(edge(page)).toHaveValue('1');
    await expect(page.getByTestId('tetrahedron-total-area')).toContainText('1.73');
    await expect(page.getByTestId('tetrahedron-volume')).toContainText('0.12');

    await edge(page).fill('8');
    await expect(edge(page)).toHaveValue('8');
    await expect(page.getByTestId('tetrahedron-total-area')).toContainText('110.85');
    await expect(page.getByTestId('tetrahedron-volume')).toContainText('60.34');

    await edge(page).fill('4');
    await progress(page).fill('0.5');
    await expect(page.getByTestId('tetrahedron-volume')).toContainText('7.54');
    await expect(page.getByTestId('tetrahedron-current-section')).toBeVisible();
    await expect(page.getByTestId('tetrahedron-current')).toContainText('0.94');
  });

  test('进度端点、播放与重置保持展开状态和参数同步', async ({ page }) => {
    await page.goto(topicUrl);
    await expect(progress(page)).toHaveValue('0');
    await expect(page.getByTestId('tetrahedron-current-volume')).toHaveCount(0);

    await progress(page).fill('0.5');
    await expect(progress(page)).toHaveValue('0.5');
    await expect(page.getByTestId('tetrahedron-current-volume')).toBeVisible();
    await progress(page).fill('1');
    await expect(progress(page)).toHaveValue('1');
    await expect(page.getByTestId('tetrahedron-current-volume')).toBeVisible();

    await page.getByRole('button', { name: '播放动画' }).click();
    await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
    await page.getByRole('button', { name: /重置动画/ }).click();
    await expect(edge(page)).toHaveValue('4');
    await expect(progress(page)).toHaveValue('0');
    await expect(page.getByTestId('tetrahedron-current-volume')).toHaveCount(0);
    await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
  });

  test('320px 与 390px 窄屏无横向溢出且核心控件可访问', async ({ page }) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 850 });
      await page.goto(topicUrl);
      await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
      await expectNoHorizontalOverflow(page, width);
      await expect(edge(page)).toBeVisible();
      await expect(progress(page)).toBeVisible();
      await expect(page.getByTestId('regular-tetrahedron-readout')).toBeVisible();
      await progress(page).fill('0.5');
      await expect(page.getByTestId('tetrahedron-current-section')).toBeVisible();
      const stage = page.getByRole('region', { name: '正四面体体积与高的二维示意动画' });
      await stage.focus();
      await expect(stage).toBeFocused();
      const canScroll = await stage.evaluate((el) => el.scrollWidth > el.clientWidth);
      if (canScroll) {
        await page.keyboard.press('ArrowRight');
        await expect.poll(() => stage.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
      }
    }
  });

  test('两道练习可提交指定的根式答案', async ({ page }) => {
    await page.goto(topicUrl);
    const questions = page.locator('.practice-question');
    await expect(questions).toHaveCount(2);

    const answers = ['16√3 cm²', '16√2/3 cm³'];
    for (const [index, answer] of answers.entries()) {
      const question = questions.nth(index);
      await question.getByRole('textbox', { name: '练习答案' }).fill(answer);
      await question.getByRole('button', { name: '检查答案' }).click();
      await expect(question.locator('.practice-feedback')).toContainText('答对了');
    }
  });
});
