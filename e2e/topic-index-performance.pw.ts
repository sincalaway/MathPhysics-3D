import { expect, test } from '@playwright/test';

test('首页不加载完整主题数据，进入详情后只请求所需分类分块', async ({ page }) => {
  const scriptRequests: string[] = [];
  page.on('request', (request) => {
    if (request.resourceType() === 'script') scriptRequests.push(new URL(request.url()).pathname);
  });
  const topicDataChunks = () => [...new Set(scriptRequests.filter((path) => /\/assets\/(?:topic|topics)-[^/]+\.js$/.test(path)))];

  await page.goto('/');
  await expect(page.getByRole('heading', { name: '从一个概念开始' })).toBeVisible();
  expect(scriptRequests.some((path) => /\/assets\/TopicPage-[^/]+\.js$/.test(path))).toBe(false);
  expect(topicDataChunks()).toHaveLength(0);

  await page.goto('/#/topic/linear-function');
  await expect(page.getByRole('heading', { name: '一次函数图像', level: 1 })).toBeVisible();
  expect(scriptRequests.some((path) => /\/assets\/TopicPage-[^/]+\.js$/.test(path))).toBe(true);
  expect(topicDataChunks().length).toBeGreaterThan(0);
  expect(topicDataChunks().length).toBeLessThan(6);
});
