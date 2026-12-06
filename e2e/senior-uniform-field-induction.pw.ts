import { expect, test } from '@playwright/test';
const url='/#/topic/senior-uniform-field-induction';

test('起止场、零变化与跨零方向语义',async({page})=>{
  await page.goto(url); const s=page.getByTestId('senior-uniform-field-induction-2d');
  await expect(s).toHaveAttribute('data-change-sign','1'); await expect(s).toContainText('−0.320 V');
  await page.getByRole('slider',{name:'终止磁场 B₁'}).fill('0.1');
  await expect(s).toHaveAttribute('data-change-sign','0'); await expect(s).toContainText('方向不存在');
  await page.getByRole('slider',{name:'起始磁场 B₀'}).fill('-0.1'); await page.getByRole('slider',{name:'终止磁场 B₁'}).fill('0.1');
  await expect(s).toHaveAttribute('data-field-sign','-1');
  await page.getByRole('slider',{name:'动画进度'}).fill('0.5'); await expect(s).toHaveAttribute('data-field-sign','0');
  await expect(s).toContainText('B =0：无方向符号'); await expect(s).toContainText('负法向（入屏）');
  await expect(s.locator('[data-testid="induction-field-symbol"]')).toHaveCount(0);
});

test('匝数面积时间电阻联动与方向反转',async({page})=>{
  await page.goto(url); const s=page.getByTestId('senior-uniform-field-induction-2d');
  await page.getByRole('slider',{name:'匝数 N'}).fill('10'); await expect(s).toContainText('−0.160 V');
  await page.getByRole('slider',{name:'固定面积 A'}).fill('0.04'); await expect(s).toContainText('−0.320 V');
  await page.getByRole('slider',{name:'线性窗口 Δt'}).fill('1'); await expect(s).toContainText('−0.160 V');
  await page.getByRole('slider',{name:'闭合电阻 R'}).fill('10'); await expect(s).toContainText('−0.016 A');
  await page.getByRole('slider',{name:'起始磁场 B₀'}).fill('0.5'); await page.getByRole('slider',{name:'终止磁场 B₁'}).fill('0.1');
  await expect(s).toHaveAttribute('data-current-direction','counterclockwise'); await expect(s.locator('[data-testid="induction-current-arrow"]')).toHaveAttribute('data-direction','counterclockwise');
});

test('进度播放状态与重置',async({page})=>{
  await page.goto(url); const s=page.getByTestId('senior-uniform-field-induction-2d');
  await page.getByRole('slider',{name:'动画进度'}).fill('1'); await expect(s).toHaveAttribute('data-time','0.500000');
  await page.getByRole('button',{name:'播放动画'}).click(); await expect(page.getByRole('button',{name:'暂停动画'})).toBeVisible(); await page.getByRole('button',{name:'暂停动画'}).click();
  await page.getByRole('slider',{name:'匝数 N'}).fill('10'); await page.getByRole('button',{name:'重置动画和参数'}).click();
  await expect(s).toContainText('−0.320 V'); await expect(page.getByRole('slider',{name:'匝数 N'})).toHaveValue('20');
});

test('窄屏可访问、键盘横向查看与符号图形',async({page})=>{
  await page.setViewportSize({width:390,height:844}); await page.goto(url); const s=page.getByTestId('senior-uniform-field-induction-2d');
  await s.focus(); await expect(s).toBeFocused(); const before=await s.evaluate((element)=>element.scrollLeft); await page.keyboard.press('ArrowRight'); const after=await s.evaluate((element)=>element.scrollLeft); expect(after).toBeGreaterThan(before); await expect(s).toHaveAttribute('aria-label',/固定线圈电磁感应/); await expect(s).toHaveAttribute('aria-label',/可横向滚动/);
  await expect(s.locator('[data-testid="induction-coil"]')).toBeVisible(); await expect(s.locator('[data-testid="induction-current-arrow"]')).toBeVisible();
  const clockwise=await s.locator('[data-testid="induction-current-arrow"]').evaluate((element)=>{const path=element as SVGPathElement; const length=path.getTotalLength(); const p0=path.getPointAtLength(length*.2); const p1=path.getPointAtLength(length*.8); return {length,cross:(p0.x-255)*(p1.y-200)-(p0.y-200)*(p1.x-255)};}); expect(clockwise.length).toBeGreaterThan(0); expect(clockwise.cross).toBeGreaterThan(0);
  await page.getByRole('slider',{name:'起始磁场 B₀'}).fill('0.5'); await page.getByRole('slider',{name:'终止磁场 B₁'}).fill('0.1'); await expect(s).toHaveAttribute('data-current-direction','counterclockwise'); const counterclockwise=await s.locator('[data-testid="induction-current-arrow"]').evaluate((element)=>{const path=element as SVGPathElement; const length=path.getTotalLength(); const p0=path.getPointAtLength(length*.2); const p1=path.getPointAtLength(length*.8); return {length,cross:(p0.x-255)*(p1.y-200)-(p0.y-200)*(p1.x-255)};}); expect(counterclockwise.length).toBeGreaterThan(0); expect(counterclockwise.cross).toBeLessThan(0);
});
