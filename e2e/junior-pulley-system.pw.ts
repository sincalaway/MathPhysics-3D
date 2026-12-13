import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-pulley-system';
const title = '理想滑轮组：承重绳段数、机械优势与距离关系';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);
const strandChoices = (page: import('@playwright/test').Page) => page.getByRole('group', { name: '承重绳段数 N' });
const readout = (page: import('@playwright/test').Page) => page.getByTestId('pulley-system-readout');

async function expectNoPageOverflow(page: import('@playwright/test').Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('首页显示 112 条知识点和 44 项初中物理，可进入滑轮组草稿', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '初中物理首批' }).locator('strong')).toHaveText('44');
  await expect(page.getByRole('heading', { name: '初中物理 · 已有44项' })).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-pulley-system$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('显示理想力距功关系，所有预设绳段数都对应正确力值和方向', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.locator('.formula-card .katex-error')).toHaveCount(0);
  await expect(parameter(page, 'weight')).toHaveValue('120');
  await expect(parameter(page, 'height')).toHaveValue('0.5');
  await expect(readout(page)).toContainText('4 段');
  await expect(readout(page)).toContainText('30 N');
  await expect(readout(page)).toContainText('2 m（向下）');
  await expect(readout(page)).toContainText('60 J');
  await expect(readout(page)).toContainText('100%');
  await expect(page.getByLabel('讲解速度')).toHaveValue('1');
  await expect(page.getByText('讲解进度')).toBeVisible();
  await expect(page.getByRole('img', { name: /4 段直接支撑负载的承重绳段.*自由端向下移动 2 米/ })).toBeVisible();
  await expect(page.getByText(/机械优势由承重绳段数决定/).first()).toBeVisible();

  const cases = [
    { count: '2', force: '60 N', distance: '1 m（向下）' },
    { count: '3', force: '40 N', distance: '1.5 m（向上）' },
    { count: '4', force: '30 N', distance: '2 m（向下）' },
    { count: '5', force: '24 N', distance: '2.5 m（向上）' },
    { count: '6', force: '20 N', distance: '3 m（向下）' },
  ];
  for (const item of cases) {
    const choice = strandChoices(page).getByRole('button', { name: item.count, exact: true });
    await choice.click();
    await expect(choice).toHaveAttribute('aria-pressed', 'true');
    await expect(readout(page)).toContainText(item.force);
    await expect(readout(page)).toContainText(item.distance);
  }

  await parameter(page, 'weight').fill('80');
  await parameter(page, 'height').fill('0.6');
  await strandChoices(page).getByRole('button', { name: '5', exact: true }).click();
  await expect(readout(page)).toContainText('16 N');
  await expect(readout(page)).toContainText('3 m（向上）');
  await expect(readout(page)).toContainText('48 J');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('pulley-system-step')).toContainText('讲解步骤 5/5');
  await expect(page.getByTestId('pulley-system-step')).toContainText('100% 只属于无损模型');
});

test('320px 窄屏无页面溢出，图形可键盘横向查看，练习和 Hash 刷新可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicPath);
  await expectNoPageOverflow(page, 320);
  await expect(page.getByText(/实际机械优势、摩擦损耗和效率不由此理想模型保证/)).toBeVisible();
  await expect(page.getByRole('textbox', { name: '练习答案' })).toHaveCount(3);

  const diagramRegion = page.getByRole('region', { name: /滑轮组图形.*左右方向键横向查看/ });
  expect(await diagramRegion.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await diagramRegion.evaluate((element) => element.clientWidth));
  await diagramRegion.focus();
  await page.keyboard.press('ArrowRight');
  expect(await diagramRegion.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  for (const [index, answer] of ['30', '2.4', '100'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await expectNoPageOverflow(page, 320);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/junior-pulley-system$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(parameter(page, 'weight')).toHaveValue('120');
  await expect(parameter(page, 'height')).toHaveValue('0.5');
  await expectNoPageOverflow(page, 320);
});
