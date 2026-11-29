import { expect, test } from '@playwright/test';

const viewports = [320, 360, 375, 390, 430, 768, 1024];

for (const width of viewports) {
  test(`首页在 ${width}px 视口内不产生页面级横向溢出`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /让公式.*动起来/ })).toBeVisible();

    const layout = await page.evaluate(() => {
      const overflowingElements = Array.from(document.body.querySelectorAll<HTMLElement>('*'))
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return {
            tag: element.tagName.toLowerCase(),
            className: typeof element.className === 'string' ? element.className : '',
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
            scrollWidth: element.scrollWidth,
            clientWidth: element.clientWidth,
          };
        })
        .filter((element) => element.right > window.innerWidth + 1)
        .slice(0, 8);

      return {
        viewportWidth: window.innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        bodyWidth: document.body.scrollWidth,
        overflowingElements,
      };
    });

    expect(layout.documentWidth, JSON.stringify(layout)).toBeLessThanOrEqual(width);
    expect(layout.bodyWidth, JSON.stringify(layout)).toBeLessThanOrEqual(width);
  });
}

test('首页支持键盘跳转、搜索和进入知识详情', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');

  const initialUrl = page.url();
  const skipLink = page.getByRole('link', { name: '跳到主要内容' });
  await expect(skipLink).toBeAttached();
  await page.keyboard.press('Tab');
  await expect(skipLink).toBeFocused();
  const skipLinkTop = await skipLink.evaluate((element) => element.getBoundingClientRect().top);
  expect(skipLinkTop).toBeGreaterThanOrEqual(0);
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(initialUrl);
  await expect(page.locator('#main-content')).toBeFocused();
  await expect(page.getByRole('heading', { name: /让公式.*动起来/ })).toBeVisible();

  await page.keyboard.press('Control+k');
  const search = page.getByRole('searchbox', { name: '搜索知识点、公式或符号' });
  await expect(search).toBeFocused();
  await search.fill('勾股定理的面积拼图证明');
  await expect(page.locator('.topic-grid .topic-card')).toHaveCount(1);

  // 搜索框之后依次经过五个筛选按钮，抵达唯一搜索结果卡片。
  for (let index = 0; index < 6; index += 1) {
    await page.keyboard.press('Tab');
  }
  const resultCard = page.locator('.topic-grid .topic-card').first();
  await expect(resultCard).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: '勾股定理的面积拼图证明', level: 1 })).toBeVisible();
});

test('详情页学习状态可用 Tab/Enter 切换，参数范围可用方向键调整', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/topic/junior-pythagorean-theorem');

  const favorite = page.getByRole('button', { name: '收藏此知识点' });
  let reachedFavorite = false;
  for (let index = 0; index < 12; index += 1) {
    await page.keyboard.press('Tab');
    if (await favorite.evaluate((element) => document.activeElement === element)) {
      reachedFavorite = true;
      break;
    }
  }
  expect(reachedFavorite).toBe(true);
  await expect(favorite).toBeFocused();
  const focusOutline = await favorite.evaluate((element) => getComputedStyle(element).outlineStyle);
  expect(focusOutline).not.toBe('none');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: '取消收藏此知识点' })).toHaveAttribute('aria-pressed', 'true');

  const slider = page.getByRole('slider', { name: '动画进度' });
  await slider.focus();
  const before = Number(await slider.inputValue());
  await page.keyboard.press('ArrowRight');
  expect(Number(await slider.inputValue())).toBeGreaterThan(before);
});

test('阶段六宽图区域可由 Tab 聚焦并通过左右方向键横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/#/topic/senior-horizontal-projectile');

  const graph = page.getByRole('region', { name: /平抛运动图/ });
  await expect(graph).toBeVisible();
  const canScrollHorizontally = await graph.evaluate((element) => element.scrollWidth > element.clientWidth);
  expect(canScrollHorizontally).toBe(true);

  const pageWidth = await page.evaluate(() => ({ viewport: window.innerWidth, document: document.documentElement.scrollWidth }));
  expect(pageWidth.document, JSON.stringify(pageWidth)).toBeLessThanOrEqual(pageWidth.viewport);

  // 从文档起点顺序前进，确认图形区域处于自然 Tab 顺序，而非仅可脚本聚焦。
  let reachedGraph = false;
  for (let index = 0; index < 20; index += 1) {
    await page.keyboard.press('Tab');
    if (await graph.evaluate((element) => document.activeElement === element)) {
      reachedGraph = true;
      break;
    }
  }
  expect(reachedGraph).toBe(true);

  const before = await graph.evaluate((element) => element.scrollLeft);
  await page.keyboard.press('ArrowRight');
  const afterRight = await graph.evaluate((element) => element.scrollLeft);
  expect(afterRight).toBeGreaterThan(before);
  await page.keyboard.press('ArrowLeft');
  const afterLeft = await graph.evaluate((element) => element.scrollLeft);
  expect(afterLeft).toBeLessThan(afterRight);
});
