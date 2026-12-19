import { expect, test } from '@playwright/test';

const APP_BASE = '/MathPhysics-3D/';
const TOPIC_URL = `${APP_BASE}#/topic/junior-mechanical-efficiency`;
const TOPIC_DATA_CHUNK = /\/assets\/topics-[^/]+\.js$/;
const ANIMATION_CHUNK = /\/assets\/MechanicalEfficiencyAnimation-[^/]+\.js$/;

function isTopicDataRequest(url: string) {
  return TOPIC_DATA_CHUNK.test(url);
}

function isAnimationRequest(url: string) {
  return ANIMATION_CHUNK.test(url);
}

test('首页不预取详情数据，详情与动画加载态在 320/1280px 下保留布局', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(APP_BASE);
  await expect(page.getByRole('heading', { name: /让公式，\s*动起来/ })).toBeVisible();
  expect(requests.some(isTopicDataRequest), `首页不应请求详情数据：${requests.join('\n')}`).toBe(false);
  expect(requests.some(isAnimationRequest), `首页不应请求动画代码块：${requests.join('\n')}`).toBe(false);
});

test('受控延迟下骨架、动画加载态、结束后的几何稳定性和窄屏适配均可观测', async ({ page }) => {
  for (const width of [320, 1280]) {
    const viewportPage = await page.context().newPage();
    await viewportPage.route('**/*', async (route) => {
      const url = route.request().url();
      if (!isTopicDataRequest(url) && !isAnimationRequest(url)) {
        await route.continue();
        return;
      }
      const response = await route.fetch();
      await new Promise((resolve) => setTimeout(resolve, 900));
      await route.fulfill({ response });
    });

    await viewportPage.setViewportSize({ width, height: 800 });
    await viewportPage.goto(TOPIC_URL);

    const topicSkeleton = viewportPage.locator('.topic-loading[role="status"]');
    await expect(topicSkeleton).toBeVisible();
    await expect(topicSkeleton.locator('.sr-only')).toHaveText(/正在加载知识详情/);
    await expect(topicSkeleton.locator('.topic-loading-block--animation')).toBeVisible();
    await expect(topicSkeleton.locator('.topic-loading-block--formula')).toBeVisible();

    await expect(viewportPage.getByRole('heading', { name: '斜面提升中的机械效率', level: 1 })).toBeVisible({ timeout: 10_000 });
    await expect(topicSkeleton).toHaveCount(0);

    const animationLoading = viewportPage.locator('.animation-loading[role="status"]');
    await expect(animationLoading).toContainText('正在加载此演示');
    const animationViewport = viewportPage.locator('.animation-viewport--mechanical-efficiency-2d');
    const before = await animationViewport.boundingBox();
    expect(before, `${width}px 动画视口在懒加载期间应存在`).not.toBeNull();

    await expect(animationLoading).toHaveCount(0, { timeout: 10_000 });
    await expect(animationViewport.locator('svg')).toBeVisible();
    const after = await animationViewport.boundingBox();
    expect(after, `${width}px 动画视口在加载后应存在`).not.toBeNull();
    expect(Math.abs(after!.width - before!.width), `${width}px 加载前后宽度不应跳变`).toBeLessThanOrEqual(1);
    expect(Math.abs(after!.height - before!.height), `${width}px 加载前后高度不应跳变`).toBeLessThanOrEqual(1);
    expect(await viewportPage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await viewportPage.close();
  }
});

test('详情数据首次失败后，真实重试按钮可恢复详情和动画', async ({ page }) => {
  let topicDataAttempts = 0;
  await page.route('**/*', async (route) => {
    const url = route.request().url();
    if (!isTopicDataRequest(url)) {
      await route.continue();
      return;
    }
    topicDataAttempts += 1;
    if (topicDataAttempts === 1) {
      await route.abort('failed');
      return;
    }
    await route.continue();
  });

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(TOPIC_URL);
  await expect(page.getByRole('alert')).toContainText('知识详情暂时无法加载');
  const retry = page.getByRole('button', { name: '重试' });
  await expect(retry).toBeVisible();
  await retry.click();
  await expect(page.getByRole('heading', { name: '斜面提升中的机械效率', level: 1 })).toBeVisible({ timeout: 10_000 });
  await expect(page.getByRole('alert')).toHaveCount(0);
  await expect(page.locator('.animation-viewport svg')).toBeVisible({ timeout: 10_000 });
  expect(topicDataAttempts).toBe(2);
});
