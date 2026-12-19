import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

for (const width of [320, 1280]) {
  test(`${width}px 首页说明课程导航与审核状态且无横向溢出`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await expect(page.locator('.hero-copy p')).toContainText('按学段、学科和章节浏览课程');
    await expect(page.locator('.hero-copy p')).toContainText('已有知识仍待学科审核');
    await expect(page.locator('.site-footer')).toContainText('已有知识内容仍待学科审核');
    await expect(page.locator('.scope-note')).toContainText('所有记录仍需教材版本映射与学科审核');
    if (width === 1280) await expect(page.locator('.nav-stage')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}

test('三级课程目录可从学段学科进入章节与专题详情', async ({ page }) => {
  await page.goto('/');
  const menu = page.locator('.course-catalog-menu');
  await menu.getByText('课程目录', { exact: true }).click();
  await expect(menu).toContainText('按层级浏览课程');
  await expect(menu).toContainText(`${COURSE_TOTAL_COUNT} 项`);

  await menu.getByText('高中物理', { exact: true }).click();
  await menu.getByText('直流电路 · 电容器充电', { exact: true }).click();
  await menu.getByRole('link', { name: '理想 RC 电路的电容充电' }).click();

  await expect(page).toHaveURL(/#\/topic\/senior-rc-charging$/);
  await expect(page.getByRole('heading', { name: '理想 RC 电路的电容充电', level: 1 })).toBeVisible();
  await expect(menu).not.toHaveAttribute('open');
});

test('320px 窄屏课程目录面板位于视口内且页面不横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');
  const menu = page.locator('.course-catalog-menu');
  await menu.getByText('课程目录', { exact: true }).click();
  const panel = page.locator('.course-catalog-panel');
  await expect(panel).toBeVisible();

  const bounds = await panel.boundingBox();
  expect(bounds).not.toBeNull();
  expect(bounds!.x).toBeGreaterThanOrEqual(0);
  expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(320);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  const juniorPhysics = menu.locator('.course-catalog-stage').filter({ hasText: '初中物理' });
  await juniorPhysics.locator(':scope > summary').click();
  const firstChapter = juniorPhysics.locator('.course-catalog-chapter > summary').first();
  await expect(firstChapter).toBeVisible();
  await firstChapter.click();
  await expect(juniorPhysics.locator('.course-catalog-chapter a').first()).toBeVisible();
  await expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('保留完整章节路径，键盘收起并重开学段后章节状态一致', async ({ page }) => {
  await page.goto('/');
  const menu = page.locator('.course-catalog-menu');
  const trigger = menu.locator('.course-catalog-trigger');
  await trigger.focus();
  await page.keyboard.press('Enter');

  const juniorPhysics = menu.locator('.course-catalog-stage').filter({ hasText: '初中物理' });
  const stageSummary = juniorPhysics.locator(':scope > summary');
  await stageSummary.focus();
  await page.keyboard.press('Enter');
  await expect(juniorPhysics.getByText('力学 · 功与机械能 · 机械功', { exact: true })).toBeVisible();
  await expect(juniorPhysics.getByText('力学 · 功与机械能 · 功率', { exact: true })).toBeVisible();

  const chapter = juniorPhysics.locator('.course-catalog-chapter').filter({ hasText: '力学 · 功与机械能 · 机械功' });
  const chapterSummary = chapter.locator(':scope > summary');
  await chapterSummary.focus();
  await page.keyboard.press('Enter');
  await expect(chapter).toHaveAttribute('open');
  await expect(chapter.locator('a').first()).toBeVisible();

  await stageSummary.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await expect(chapter).not.toHaveAttribute('open');
  await expect(chapter.locator('a')).toHaveCount(0);
  await chapterSummary.focus();
  await page.keyboard.press('Enter');
  await expect(chapter).toHaveAttribute('open');
  await expect(chapter.locator('a').first()).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).not.toHaveAttribute('open');
  await expect(trigger).toBeFocused();
});

for (const width of [320, 470, 760, 950, 1280]) {
  for (const theme of ['dark', 'light'] as const) {
    test(`${width}px ${theme} 主题下目录文字与交互区域保持可读可用`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/');
      if (theme === 'light') await page.getByRole('button', { name: '切换到浅色主题' }).click();

      const menu = page.locator('.course-catalog-menu');
      await menu.getByText('课程目录', { exact: true }).click();
      const stage = menu.locator('.course-catalog-stage').filter({ hasText: '初中数学' });
      await stage.locator(':scope > summary').click();
      const chapter = stage.locator('.course-catalog-chapter').filter({ hasText: '函数 · 一次函数' });
      const chapterSummary = chapter.locator(':scope > summary');
      await chapterSummary.click();
      const link = chapter.getByRole('link', { name: '一次函数图像' });
      await expect(link).toBeVisible();

      for (const item of [chapterSummary, link]) {
        expect(await item.evaluate((element) => parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(13);
        expect((await item.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      }
      expect(await stage.locator('.course-catalog-count').first().evaluate((element) => parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(12);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      if (theme === 'light') {
        await expect(chapterSummary).toHaveCSS('color', 'rgb(8, 116, 94)');
        await link.hover();
        await expect(link).toHaveCSS('color', 'rgb(8, 116, 94)');
      }
    });
  }
}

test('窄屏长目录内部可滚动到末尾并使用键盘关闭', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 600 });
  await page.goto('/');
  const menu = page.locator('.course-catalog-menu');
  const trigger = menu.locator('.course-catalog-trigger');
  await trigger.click();
  const juniorPhysics = menu.locator('.course-catalog-stage').filter({ hasText: '初中物理' });
  await juniorPhysics.locator(':scope > summary').click();
  const panel = menu.locator('.course-catalog-panel');
  expect(await panel.evaluate((element) => element.scrollHeight > element.clientHeight)).toBe(true);
  const lastStage = menu.locator('.course-catalog-stage').filter({ hasText: '高中物理' }).locator(':scope > summary');
  await lastStage.scrollIntoViewIfNeeded();
  await lastStage.focus();
  await expect(lastStage).toBeFocused();
  await expect(lastStage).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(menu.getByText('直流电路 · 电容器充电', { exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).not.toHaveAttribute('open');
  await expect(trigger).toBeFocused();
});
