import { expect, test } from '@playwright/test';
const url = '/#/topic/senior-uniform-electric-potential';
test('电势专题默认读数、单位和练习', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '平行板间匀强电场的电势与电势能' })).toBeVisible();
  await expect(page.getByRole('img', { name: /理想平行板间匀强电场电势示意/ })).toBeVisible();
  await expect(page.getByText('0.00 V').first()).toBeVisible();
  await expect(page.getByText('0.00 μJ').first()).toBeVisible();
  const answer = page.locator('#answer-senior-uniform-electric-potential-1');
  await answer.fill('80'); await page.locator('.practice-submit').first().click();
  await expect(page.getByText('答对了')).toBeVisible();
});
test('负场参数改变高低电势板与符号读数', async ({ page }) => {
  await page.goto(url);
  const field = page.getByRole('slider', { name: '竖直电场分量 Eᵧ' });
  await field.fill('-1000');
  await expect(page.getByText('+80.00 V')).toBeVisible();
  await expect(page.getByText('B（高电势）')).toBeVisible();
  await expect(page.getByText('A（低电势，V=0）')).toBeVisible();
});
