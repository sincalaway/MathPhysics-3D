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

test('RC 放电专题归入高中物理的电容器放电章节', async ({ page }) => {
  await page.goto('/');
  const menu = page.locator('.course-catalog-menu');
  await menu.getByText('课程目录', { exact: true }).click();
  await menu.getByText('高中物理', { exact: true }).click();
  await menu.getByText('直流电路 · 电容器放电', { exact: true }).click();
  await menu.getByRole('link', { name: '理想 RC 电路的电容放电' }).click();

  await expect(page).toHaveURL(/#\/topic\/senior-rc-discharging$/);
  await expect(page.getByRole('heading', { name: '理想 RC 电路的电容放电', level: 1 })).toBeVisible();
  await expect(menu).not.toHaveAttribute('open');
});

test('详情页打开目录时定位当前课程并展开完整三级路径', async ({ page }) => {
  await page.goto('/#/topic/senior-rc-charging');
  await expect(page.getByRole('heading', { name: '理想 RC 电路的电容充电', level: 1 })).toBeVisible();

  const menu = page.locator('.course-catalog-menu');
  await menu.getByText('课程目录', { exact: true }).click();
  const stage = menu.locator('.course-catalog-stage.is-current-path');
  const chapter = menu.locator('.course-catalog-chapter.is-current-path');
  const currentLink = menu.getByRole('link', { name: /理想 RC 电路的电容充电/ });
  await expect(stage).toContainText('高中物理');
  await expect(stage).toHaveAttribute('open');
  await expect(chapter).toHaveAttribute('open');
  await expect(currentLink).toHaveAttribute('aria-current', 'page');
  await expect(currentLink).toContainText('当前');

  await stage.locator(':scope > summary').click();
  await expect(stage).not.toHaveAttribute('open');
  await expect(menu.locator('[aria-current="page"]')).toHaveCount(0);
});

test('未知专题首页不误标课程目录当前项', async ({ page }) => {
  await page.goto('/#/topic/not-a-real-topic');
  await expect(page).toHaveURL(/#\/not-found$/);
  const menu = page.locator('.course-catalog-menu');
  await menu.getByText('课程目录', { exact: true }).click();
  await expect(menu.locator('.is-current-path')).toHaveCount(0);
  await expect(menu.locator('[aria-current="page"]')).toHaveCount(0);
});

for (const theme of ['dark', 'light'] as const) {
  test(`320px ${theme} 主题打开详情目录时只滚动面板并恢复当前路径`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 600 });
    await page.goto('/#/topic/senior-rc-charging');
    await expect(page.getByRole('heading', { name: '理想 RC 电路的电容充电', level: 1 })).toBeVisible();
    if (theme === 'light') await page.getByRole('button', { name: '切换到浅色主题' }).click();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const pageScrollBefore = await page.evaluate(() => window.scrollY);

    const menu = page.locator('.course-catalog-menu');
    await menu.getByText('课程目录', { exact: true }).evaluate((element) => (element as HTMLElement).click());
    const panel = menu.locator('.course-catalog-panel');
    const currentLink = menu.getByRole('link', { name: /理想 RC 电路的电容充电/ });
    await expect(currentLink).toBeVisible();
    await expect.poll(async () => page.evaluate(() => window.scrollY)).toBe(pageScrollBefore);
    await expect.poll(async () => panel.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
    expect(await currentLink.evaluate((link) => {
      const item = link.getBoundingClientRect();
      const viewport = link.closest('.course-catalog-panel')!.getBoundingClientRect();
      return item.top >= viewport.top && item.bottom <= viewport.bottom;
    })).toBe(true);

    await panel.evaluate((element) => { element.scrollTop = 0; });
    await expect.poll(async () => panel.evaluate((element) => element.scrollTop)).toBe(0);
    const unrelatedSummary = menu.locator('.course-catalog-stage').filter({ hasText: '小学数学' }).locator(':scope > summary');
    await expect(unrelatedSummary).toBeVisible();
    await unrelatedSummary.click();
    await expect.poll(async () => panel.evaluate((element) => element.scrollTop)).toBe(0);
    await expect.poll(async () => page.evaluate(() => window.scrollY)).toBe(pageScrollBefore);

    await menu.locator('.course-catalog-stage.is-current-path > summary').click();
    await expect(currentLink).toHaveCount(0);
    await menu.getByText('课程目录', { exact: true }).evaluate((element) => (element as HTMLElement).click());
    await menu.getByText('课程目录', { exact: true }).evaluate((element) => (element as HTMLElement).click());
    await expect(currentLink).toBeVisible();
    await expect.poll(async () => page.evaluate(() => window.scrollY)).toBe(pageScrollBefore);
    expect(await currentLink.evaluate((link) => {
      const item = link.getBoundingClientRect();
      const viewport = link.closest('.course-catalog-panel')!.getBoundingClientRect();
      return item.top >= viewport.top && item.bottom <= viewport.bottom;
    })).toBe(true);
  });
}

test('同章节切换专题后重开目录定位新的当前项', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 600 });
  await page.goto('/#/topic/junior-mechanical-efficiency');
  const menu = page.locator('.course-catalog-menu');
  await menu.getByText('课程目录', { exact: true }).click();
  const chapter = menu.locator('.course-catalog-chapter').filter({ hasText: '力学 · 功与机械能 · 简单机械' });
  await expect(chapter).toHaveAttribute('open');
  const nextTopic = chapter.getByRole('link').nth(1);
  await expect(nextTopic).toBeVisible();
  await nextTopic.click();
  await expect(page).toHaveURL(/#\/topic\/junior-/);
  await expect(menu).not.toHaveAttribute('open');
  await menu.getByText('课程目录', { exact: true }).click();
  await expect(menu.locator('[aria-current="page"]')).toHaveCount(1);
  await expect(menu.locator('[aria-current="page"]')).toContainText(await nextTopic.textContent() ?? '');
  await expect(menu.locator('.course-catalog-chapter.is-current-path')).toHaveAttribute('open');
});

test('目录保持打开时跨章节与同章节路由切换只定位一次当前项', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 600 });
  await page.goto('/#/topic/junior-electric-power-energy');
  await expect(page.getByRole('heading', { name: '电功率与电能', level: 1 })).toBeVisible();

  const menu = page.locator('.course-catalog-menu');
  const panel = menu.locator('.course-catalog-panel');
  await menu.getByText('课程目录', { exact: true }).click();
  const pageScrollBefore = await page.evaluate(() => window.scrollY);
  const crossChapterLink = page.locator('.related-card .related-link').filter({ hasText: '机械功率' });
  await expect(crossChapterLink).toHaveCount(1);
  expect(await crossChapterLink.evaluate((element) => !element.closest('.course-catalog-menu'))).toBe(true);
  await expect(crossChapterLink).toBeVisible();
  await crossChapterLink.evaluate((element) => (element as HTMLElement).click());
  await expect(page).toHaveURL(/#\/topic\/junior-mechanical-power$/);
  await expect(menu).toHaveAttribute('open');
  await expect(menu.locator('[aria-current="page"]')).toHaveCount(1);
  const crossCurrent = menu.locator('[aria-current="page"]');
  await expect(crossCurrent).toContainText('机械功率');
  await expect(crossCurrent).toBeVisible();
  await expect(menu.locator('.course-catalog-chapter.is-current-path')).toHaveAttribute('open');
  await expect.poll(async () => page.evaluate(() => window.scrollY)).toBe(pageScrollBefore);
  expect(await crossCurrent.evaluate((link) => {
    const item = link.getBoundingClientRect();
    const viewport = link.closest('.course-catalog-panel')!.getBoundingClientRect();
    return item.top >= viewport.top && item.bottom <= viewport.bottom;
  })).toBe(true);

  const sameChapterLink = page.locator('.related-link').filter({ hasText: '机械功' });
  await expect(sameChapterLink).toBeVisible();
  await sameChapterLink.evaluate((element) => (element as HTMLElement).click());
  await expect(page).toHaveURL(/#\/topic\/junior-mechanical-work$/);
  await expect(menu).toHaveAttribute('open');
  await expect(menu.locator('[aria-current="page"]')).toHaveCount(1);
  const sameCurrent = menu.locator('[aria-current="page"]');
  await expect(sameCurrent).toContainText('机械功');
  await expect(sameCurrent).toBeVisible();
  await expect(menu.locator('.course-catalog-chapter.is-current-path')).toHaveAttribute('open');
  await expect.poll(async () => page.evaluate(() => window.scrollY)).toBe(0);
  expect(await panel.evaluate((element) => element.scrollTop)).toBeGreaterThanOrEqual(0);
});

test('详情页目录可用键盘收起当前章节并用 Escape 关闭恢复触发器焦点', async ({ page }) => {
  await page.goto('/#/topic/junior-mechanical-efficiency');
  const menu = page.locator('.course-catalog-menu');
  const trigger = menu.locator('.course-catalog-trigger');
  await trigger.click();
  const currentChapter = menu.locator('.course-catalog-chapter.is-current-path');
  const chapterSummary = currentChapter.locator(':scope > summary');
  await expect(currentChapter).toHaveAttribute('open');
  await chapterSummary.focus();
  await page.keyboard.press('Enter');
  await expect(currentChapter).not.toHaveAttribute('open');
  await expect(menu.locator('[aria-current="page"]')).toHaveCount(0);
  await chapterSummary.focus();
  await page.keyboard.press('Enter');
  await expect(currentChapter).toHaveAttribute('open');
  await page.keyboard.press('Escape');
  await expect(menu).not.toHaveAttribute('open');
  await expect(trigger).toBeFocused();
});

test('键盘进入目录并用 Enter 激活不同专题后关闭菜单且焦点落在触发器', async ({ page }) => {
  await page.goto('/#/topic/junior-mechanical-efficiency');
  const menu = page.locator('.course-catalog-menu');
  const trigger = menu.locator('.course-catalog-trigger');
  const currentTopicUrl = page.url();

  await trigger.focus();
  await page.keyboard.press('Enter');
  const chapter = menu.locator('.course-catalog-chapter.is-current-path');
  const target = chapter.getByRole('link', { name: '动滑轮的省力与距离关系' });
  await expect(target).toBeVisible();
  await target.focus();
  await page.keyboard.press('Enter');

  await expect(page).not.toHaveURL(currentTopicUrl);
  await expect(page).toHaveURL(/#\/topic\/junior-movable-pulley$/);
  await expect(menu).not.toHaveAttribute('open');
  await expect(trigger).toBeFocused();
  await expect(page.getByRole('heading', { name: '动滑轮的省力与距离关系', level: 1 })).toBeVisible();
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
