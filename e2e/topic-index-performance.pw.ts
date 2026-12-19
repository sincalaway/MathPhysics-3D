import { expect, test } from '@playwright/test';

test('首页只请求轻量目录数据，进入主题后再加载完整详情模块', async ({ page }) => {
  const scriptRequests: string[] = [];
  page.on('request', (request) => {
    if (request.resourceType() === 'script') scriptRequests.push(new URL(request.url()).pathname);
  });

  await page.goto('/');
  await expect(page.getByRole('heading', { name: '从一个概念开始' })).toBeVisible();
  expect(scriptRequests.some((path) => /\/assets\/TopicPage-[^/]+\.js$/.test(path))).toBe(false);

  await page.goto('/#/topic/linear-function');
  await expect(page.getByRole('heading', { name: '一次函数图像', level: 1 })).toBeVisible();
  expect(scriptRequests.some((path) => /\/assets\/TopicPage-[^/]+\.js$/.test(path))).toBe(true);
});
