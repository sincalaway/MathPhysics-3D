import { expect, test } from '@playwright/test';

const topicUrl = '/#/topic/senior-right-cone-surface-area';

async function openTopic(page: import('@playwright/test').Page) {
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '直圆锥侧面积与表面积', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
}

test.describe('senior right cone surface area', () => {
  test('390px 无横向溢出，极值 SVG 标签不重叠且进度几何诚实', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openTopic(page);
    expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth))).toBeLessThanOrEqual(390);

    const svg = page.getByRole('img', { name: /直圆锥侧面积与表面积/ });
    await expect(svg).toBeVisible();
    const geometry = await svg.evaluate((node) => {
      const root = node as SVGSVGElement;
      const base = root.querySelector('[data-testid="right-cone-net-base"]')!.getBBox();
      const caption = root.querySelector('[data-testid="right-cone-sector-caption"]')!.getBBox();
      const footer = root.querySelector('[data-testid="right-cone-surface-footer"]')!.getBBox();
      return {
        baseBottom: base.y + base.height,
        captionTop: caption.y,
        captionBottom: caption.y + caption.height,
        footerTop: footer.y,
        viewBoxHeight: root.viewBox.baseVal.height,
      };
    });
    expect(geometry.baseBottom).toBeLessThan(geometry.captionTop);
    expect(geometry.captionBottom).toBeLessThan(geometry.footerTop);
    expect(geometry.footerTop).toBeLessThanOrEqual(geometry.viewBoxHeight);

    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.fill('0');
    await expect(page.getByTestId('right-cone-current-area')).toContainText('0%');
    await expect(page.getByText(/圆心角 0\.00°/)).toBeVisible();
    await expect(page.getByTestId('right-cone-sector')).toHaveAttribute('d', '');
    await progress.fill('0.5');
    await expect(page.getByTestId('right-cone-current-area')).toContainText('50%');
    await expect(page.getByText(/圆心角 108\.00°/)).toBeVisible();
    await expect(page.getByTestId('right-cone-sector')).toHaveAttribute('d', /^M /);
    await progress.fill('1');
    await expect(page.getByTestId('right-cone-current-area')).toContainText('100%');
    await expect(page.getByText(/圆心角 216\.00°/)).toBeVisible();
    await expect(page.getByTestId('right-cone-current-area')).toContainText('47.12 cm²');
  });

  test('半径与高度端点更新数值，深链刷新保留专题和 draft 状态', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openTopic(page);
    const radius = page.getByRole('slider', { name: '底面半径 r（演示范围）' });
    const height = page.getByRole('slider', { name: '圆锥高 h（演示范围）' });
    await radius.focus();
    await page.keyboard.press('Home');
    await height.focus();
    await page.keyboard.press('End');
    await expect(radius).toHaveValue('1');
    await expect(height).toHaveValue('10');
    await expect(page.getByTestId('right-cone-total-area')).toContainText('34.71');
    await radius.focus();
    await page.keyboard.press('End');
    await height.focus();
    await page.keyboard.press('Home');
    await expect(radius).toHaveValue('6');
    await expect(height).toHaveValue('2');
    await expect(page.getByTestId('right-cone-total-area')).toContainText('232.31');

    await page.reload();
    await expect(page).toHaveURL(/senior-right-cone-surface-area/);
    await expect(page.getByRole('heading', { name: '直圆锥侧面积与表面积', level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByTestId('right-cone-total-area')).toContainText('75.40');
  });

  test('动画区域可用键盘聚焦并滚动到 SVG 内容', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openTopic(page);
    const stage = page.getByRole('region', { name: '直圆锥表面积：扇形展开互动动画' });
    await stage.focus();
    await expect(stage).toBeFocused();
    const before = await stage.evaluate((node) => node.scrollLeft);
    await page.keyboard.press('End');
    const after = await stage.evaluate((node) => node.scrollLeft);
    expect(after).toBeGreaterThanOrEqual(before);
    await page.keyboard.press('Home');
    await expect(stage).toBeFocused();
  });

  test('两道练习均可提交正确答案', async ({ page }) => {
    await openTopic(page);
    const questions = page.locator('.practice-question');
    await expect(questions).toHaveCount(2);
    await questions.nth(0).getByRole('textbox', { name: '练习答案' }).fill('15π cm²');
    await questions.nth(0).getByRole('button', { name: '检查答案' }).click();
    await expect(questions.nth(0).locator('.practice-feedback')).toContainText('答对了');
    await questions.nth(1).getByRole('textbox', { name: '练习答案' }).fill('24π cm²');
    await questions.nth(1).getByRole('button', { name: '检查答案' }).click();
    await expect(questions.nth(1).locator('.practice-feedback')).toContainText('答对了');
  });
});
