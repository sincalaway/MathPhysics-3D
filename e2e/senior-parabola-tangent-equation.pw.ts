import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-parabola-tangent-equation';
const readout = (page: Page) => page.getByTestId('parabola-tangent-readout');
const progress = (page: Page) => page.getByRole('slider', { name: '动画进度' });
const pParameter = (page: Page) => page.getByRole('slider', { name: '顶点到焦点距离 p' });

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('抛物线切线动画区域不可达');
}

async function expectPointOnVisibleTangent(page: Page): Promise<void> {
  const geometry = await page.evaluate(() => {
    const point = document.querySelector<SVGCircleElement>('[data-testid="parabola-tangent-point"]');
    const line = document.querySelector<SVGLineElement>('[data-testid="parabola-tangent-line"]');
    if (!point || !line) throw new Error('切点或切线 SVG 元素未渲染');
    const px = Number(point.getAttribute('cx'));
    const py = Number(point.getAttribute('cy'));
    const x1 = Number(line.getAttribute('x1'));
    const y1 = Number(line.getAttribute('y1'));
    const x2 = Number(line.getAttribute('x2'));
    const y2 = Number(line.getAttribute('y2'));
    const distance = Math.abs((y2 - y1) * px - (x2 - x1) * py + x2 * y1 - y2 * x1) / Math.hypot(x2 - x1, y2 - y1);
    return {
      pointWithin: px >= 36 && px <= 644 && py >= 30 && py <= 438,
      lineWithin: [x1, x2].every((x) => x >= 36 && x <= 644) && [y1, y2].every((y) => y >= 30 && y <= 438),
      distance,
      x1,
      x2,
      y1,
      y2,
      px,
      py,
    };
  });
  expect(geometry.pointWithin).toBe(true);
  expect(geometry.lineWithin).toBe(true);
  expect(geometry.distance).toBeLessThan(1);
}

test('首页统计、专题入口与草稿状态正确', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '标准抛物线切线方程与切点参数', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('切点参数 t', { exact: true })).toBeVisible();
});

test('水平右开口的负参数、顶点参数和正参数均绘出穿过切点的正确切线', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(readout(page)).toContainText('y² = 12x');

  await progress(page).fill('0');
  await expect(readout(page)).toContainText('p = 3；t = −1.5');
  await expect(readout(page)).toContainText('P = (6.75,−9)');
  await expect(readout(page)).toContainText('x + 1.5y + 6.75 = 0');
  await expectPointOnVisibleTangent(page);

  await progress(page).fill('0.5');
  await expect(readout(page)).toContainText('p = 3；t = 0');
  await expect(readout(page)).toContainText('x + 0y + 0 = 0');
  const vertexLine = await page.getByTestId('parabola-tangent-line').evaluate((element) => [element.getAttribute('x1'), element.getAttribute('x2')]);
  expect(vertexLine).toEqual(['150', '150']);
  await expectPointOnVisibleTangent(page);

  await progress(page).fill('1');
  await expect(readout(page)).toContainText('p = 3；t = 1.5');
  await expect(readout(page)).toContainText('P = (6.75,9)');
  await expectPointOnVisibleTangent(page);
});

test('竖直上开口覆盖 p=5 时正负端点、顶点与视窗内切线', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '竖直向上' }).click();
  await pParameter(page).fill('5');
  await expect(readout(page)).toContainText('x² = 20y');

  await progress(page).fill('0');
  await expect(readout(page)).toContainText('P = (−15,11.25)');
  await expect(readout(page)).toContainText('y + 1.5x + 11.25 = 0');
  await expectPointOnVisibleTangent(page);

  await progress(page).fill('0.5');
  await expect(readout(page)).toContainText('P = (0,0)');
  await expect(readout(page)).toContainText('y + 0x + 0 = 0');
  const vertexLine = await page.getByTestId('parabola-tangent-line').evaluate((element) => [element.getAttribute('y1'), element.getAttribute('y2')]);
  expect(vertexLine).toEqual(['390', '390']);
  await expectPointOnVisibleTangent(page);

  await progress(page).fill('1');
  await expect(readout(page)).toContainText('P = (15,11.25)');
  await expectPointOnVisibleTangent(page);
});

test('p 滑块改变方程、切点和切线，且 p=1 与 p=5 的切点都在视窗内', async ({ page }) => {
  await page.goto(topicUrl);
  await pParameter(page).fill('1');
  await progress(page).fill('1');
  await expect(readout(page)).toContainText('y² = 4x');
  await expect(readout(page)).toContainText('P = (2.25,3)');
  await expectPointOnVisibleTangent(page);

  await pParameter(page).fill('5');
  await expect(readout(page)).toContainText('y² = 20x');
  await expect(readout(page)).toContainText('P = (11.25,15)');
  await expectPointOnVisibleTangent(page);
});

test('交互范围标明进度映射而不误称时间或限制数学定义域', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(page.getByText('切点参数 t', { exact: true })).toBeVisible();
  await expect(page.getByText(/进度表示参数 t，不表示时间/)).toBeVisible();
  await expect(page.locator('.conditions-list')).toContainText('公式仍适用于任意 p>0 与 t∈R');
  await expect(page.locator('.conditions-list')).toContainText('不扩展到平移、旋转、左/下开口或一般圆锥');
  await expect(page.locator('.source-card')).toContainText('OpenStax College Algebra 2e');
});

test('窄屏可键盘到达并横向查看动画，播放与重置同步恢复方向和参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /抛物线切线动画/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  await pParameter(page).fill('5');
  await page.getByRole('button', { name: '竖直向上' }).click();
  await progress(page).fill('0.5');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(pParameter(page)).toHaveValue('3');
  await expect(page.getByRole('button', { name: '水平向右' })).toHaveAttribute('aria-pressed', 'true');
  await expect(progress(page)).toHaveValue('0');
  await expect(readout(page)).toContainText('t = −1.5');
});

test('专题示例与两道练习明确对应切点参数及顶点切线', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(page.locator('.example-content').first()).toContainText('T=(12,12)');
  await expect(page.locator('.example-content').first()).toContainText('(y−12)²=0');
  const questions = page.locator('.practice-question');
  await questions.nth(0).getByRole('textbox', { name: '练习答案' }).fill('错误答案');
  await questions.nth(0).getByRole('button', { name: '检查答案' }).click();
  await expect(questions.nth(0).locator('.practice-feedback')).toContainText('切线 x+2y+8=0');
  await questions.nth(1).getByRole('textbox', { name: '练习答案' }).fill('错误答案');
  await questions.nth(1).getByRole('button', { name: '检查答案' }).click();
  await expect(questions.nth(1).locator('.practice-feedback')).toContainText('切线 y=0');
});
