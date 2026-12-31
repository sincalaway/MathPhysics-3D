import { expect, test } from '@playwright/test';

test('新增小数数轴内容可从首页进入，普通详情路径也能正确恢复', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const topicLink = page.getByRole('link', { name: /小数在数轴上的位置/ }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-number-line$/);
  await expect(page.getByRole('heading', { name: '小数在数轴上的位置', level: 1 })).toBeVisible();
  await expect(page.getByRole('img', { name: /数轴范围 0 到 2/ })).toBeVisible();

  await page.goto('/MathPhysics-3D/topic/primary-decimal-number-line');
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-number-line$/);
  await expect(page.getByRole('heading', { name: '小数在数轴上的位置', level: 1 })).toBeVisible();

  const formula = page.locator('.formula-card .formula');
  await expect(formula.locator('.katex-html')).toBeVisible();
  for (const width of [320, 390, 1265]) {
    await page.setViewportSize({ width, height: 844 });
    const fits = await formula.evaluate((element) => {
      const bounds = element.getBoundingClientRect();
      const content = element.querySelector('.katex-html')?.getBoundingClientRect();
      return !!content && content.left >= bounds.left && content.right <= bounds.right;
    });
    expect(fits, `公式应在 ${width}px 视口的容器内完整显示`).toBe(true);
  }
  await page.setViewportSize({ width: 390, height: 844 });

  const valueSlider = page.locator('#parameter-value');
  await valueSlider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(valueSlider).toHaveValue('1.5');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();

  await page.locator('#answer-decimal-number-line-1').fill('1.6');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});

test('圆面积推导可从首页进入、调节半径和分割数并完成练习', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const topicLink = page.getByRole('link', { name: /圆面积公式动态推导/ }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-circle-area-derivation$/);
  await expect(page.getByRole('heading', { name: '圆面积公式动态推导', level: 1 })).toBeVisible();
  await expect(page.getByText(/当扇形数不断增加并趋于无穷时/)).toBeVisible();
  const animation = page.getByRole('img', { name: /圆半径 4 厘米，等分为 32 个扇形/ });
  await expect(animation).toBeVisible();
  await expect(page.getByText('S = πr² ≈ 50.27 cm²')).toBeVisible();

  const radiusSlider = page.locator('#parameter-radius');
  await radiusSlider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(radiusSlider).toHaveValue('4.5');
  await expect(page.getByRole('img', { name: /圆半径 4\.5 厘米/ })).toBeVisible();

  const sectorsSlider = page.locator('#parameter-sectors');
  await sectorsSlider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(sectorsSlider).toHaveValue('40');
  await expect(page.getByRole('img', { name: /等分为 40 个扇形/ })).toBeVisible();

  await page.locator('#answer-circle-area-1').fill('78.5');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});

test('圆周长与直径关系可进入详情、交互观察并完成练习', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const topicLink = page.getByRole('link', { name: /圆周长与直径的关系/ }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-circle-circumference$/);
  await expect(page.getByRole('heading', { name: '圆周长与直径的关系', level: 1 })).toBeVisible();
  await expect(page.getByText('C = πd = 2πr')).toBeVisible();
  await expect(page.getByText(/真实实验可用细绳绕圆一周/)).toBeVisible();
  await expect(page.getByText('C = π × 8 ≈ 25.13 cm')).toBeVisible();

  const diameterSlider = page.locator('#parameter-diameter');
  await diameterSlider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(diameterSlider).toHaveValue('9');
  await expect(page.getByRole('img', { name: /直径 9 厘米/ })).toBeVisible();

  const errorSlider = page.locator('#parameter-readingError');
  await errorSlider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(errorSlider).toHaveValue('0.1');
  await expect(page.getByRole('img', { name: /比值约 3\.15/ })).toBeVisible();

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.focus();
  await page.keyboard.press('End');
  await expect(page.getByRole('img', { name: /展开的长度约等于 3\.14 个直径/ })).toBeVisible();
  await page.locator('#answer-circle-circumference-1').fill('31.4');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});


test('小数位值与百分之一可从首页进入、调整位值进度并完成练习', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const topicLink = page.getByRole('link', { name: /小数的位值与百分之一/ }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-place-value$/);
  await expect(page.getByRole('heading', { name: '小数的位值与百分之一', level: 1 })).toBeVisible();
  await expect(page.getByText(/0\.34/).first()).toBeVisible();

  const tenthsSlider = page.locator('#parameter-tenths');
  await tenthsSlider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(tenthsSlider).toHaveValue('4');
  const hundredthsSlider = page.locator('#parameter-hundredths');
  await hundredthsSlider.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(hundredthsSlider).toHaveValue('3');

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByRole('img', { name: /目标值 0\.43；当前读数 0\.43/ })).toBeVisible();

  await page.locator('#answer-decimal-place-value-1').fill('0.90');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});

test('小数加法逐列展示进位、双向混合精度切换、非零整数范围和末尾零', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('link', { name: /小数加法中的数位对齐与进位/ }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-addition$/);
  await expect(page.getByRole('heading', { name: '小数加法中的数位对齐与进位', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('img', { name: /6\.68 \+ 5\.57 = 12\.25/ })).toBeVisible();
  const formula = page.locator('.formula-card .formula');
  await expect(formula.locator('.katex-html')).toBeVisible();
  await expect(formula.locator('.katex-error')).toHaveCount(0);
  await expect(formula.locator('.katex-html .mfrac')).toHaveCount(6);
  for (const width of [320, 390, 1265]) {
    await page.setViewportSize({ width, height: 844 });
    const formulaFits = await formula.evaluate((element) => {
      const bounds = element.getBoundingClientRect();
      const content = element.querySelector('.katex-html')?.getBoundingClientRect();
      return !!content && content.left >= bounds.left && content.right <= bounds.right;
    });
    expect(formulaFits, `小数加法公式应在 ${width}px 视口内完整显示`).toBe(true);
    const pageFits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
    expect(pageFits, `页面在 ${width}px 视口不应横向溢出`).toBe(true);
  }
  await page.setViewportSize({ width: 390, height: 844 });

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.focus();
  await page.keyboard.press('End');
  await expect(page.locator('[data-testid="decimal-carry-hundredths"]')).toBeVisible();
  await expect(page.locator('[data-testid="decimal-carry-tenths"]')).toBeVisible();
  await expect(page.locator('[data-testid="decimal-carry-ones"]')).toBeVisible();
  await expect(page.locator('svg.decimal-addition-svg > text.primary-svg-label').first()).toHaveText('结果：6.68 + 5.57 = 12.25');

  const wholeA = page.locator('#parameter-wholeA');
  await wholeA.focus();
  await page.keyboard.press('Home');
  await expect(wholeA).toHaveValue('1');
  await expect(page.getByRole('img', { name: /1\.68 \+ 5\.57 = 7\.25/ })).toBeVisible();
  await page.keyboard.press('End');
  await expect(wholeA).toHaveValue('9');
  await expect(page.getByRole('img', { name: /9\.68 \+ 5\.57 = 15\.25/ })).toBeVisible();

  const hundredthsA = page.locator('#parameter-hundredthsA');
  await hundredthsA.focus();
  await page.keyboard.press('Home');
  await expect(hundredthsA).toHaveValue('0');
  await expect(page.getByRole('img', { name: /9\.60 \+ 5\.57 = 15\.17/ })).toBeVisible();
  await page.keyboard.press('End');
  await expect(hundredthsA).toHaveValue('9');
  await expect(page.getByRole('img', { name: /9\.69 \+ 5\.57 = 15\.26/ })).toBeVisible();

  await page.getByRole('button', { name: 'A 到十分位，B 到百分位' }).click();
  await expect(page.locator('#parameter-hundredthsA')).toHaveCount(0);
  await expect(page.getByRole('img', { name: /9\.6 \+ 5\.57 = 15\.17.*百分位缺位，补 0 后计算/ })).toBeVisible();
  await expect(page.getByTestId('decimal-addition-padded-zero')).toHaveText('0');
  await expect(page.getByText(/百分位缺位时补 0（例如 6\.6 = 6\.60）/)).toBeVisible();
  await page.getByRole('button', { name: '都到百分位' }).click();
  await expect(page.locator('#parameter-hundredthsA')).toHaveValue('9');
  await expect(page.getByRole('img', { name: /9\.69 \+ 5\.57 = 15\.26/ })).toBeVisible();

  await wholeA.focus();
  for (let step = 0; step < 3; step += 1) await page.keyboard.press('ArrowLeft');
  await hundredthsA.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(wholeA).toHaveValue('6');
  await expect(hundredthsA).toHaveValue('8');
  await page.getByRole('button', { name: 'A 到百分位，B 到十分位' }).click();
  await expect(hundredthsA).toHaveValue('8');
  await expect(page.locator('#parameter-hundredthsB')).toHaveCount(0);
  await expect(page.getByRole('img', { name: /6\.68 \+ 5\.5 = 12\.18.*加数 B 的百分位缺位，补 0 后计算/ })).toBeVisible();
  await expect(page.getByTestId('decimal-addition-padded-zero')).toHaveText('0');
  await expect(page.getByText(/加数 B 只到十分位.*5\.5 = 5\.50/)).toBeVisible();
  await page.getByRole('button', { name: '都到百分位' }).click();
  await expect(page.locator('#parameter-hundredthsB')).toHaveValue('7');
  await expect(page.getByRole('img', { name: /6\.68 \+ 5\.57 = 12\.25/ })).toBeVisible();

  const additionMode3 = page.getByRole('button', { name: '都到十分位' });
  await additionMode3.click();
  await expect(additionMode3).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#parameter-hundredthsA')).toHaveCount(0);
  await expect(page.locator('#parameter-hundredthsB')).toHaveCount(0);
  await expect(page.locator('#parameter-tenthsA')).toHaveValue('6');
  await expect(page.locator('#parameter-tenthsB')).toHaveValue('5');
  await expect(page.getByText(/双十分位精度：6\.6\+5\.5。把两个加数的百分位都补 0/)).toBeVisible();
  await expect(page.getByText('12.10').first()).toBeVisible();
  await expect(page.getByRole('img', { name: /6\.6 \+ 5\.5 = 12\.10.*加数 A、B 的百分位缺位，补 0 后计算/ })).toBeVisible();
  await expect(page.getByTestId('decimal-addition-padded-zero')).toHaveText('0');
  await expect(page.getByTestId('decimal-addition-padded-zero-b')).toHaveText('0');
  await page.getByRole('slider', { name: '动画进度' }).fill('1');
  await expect(page.getByRole('img', { name: /结果：6\.6 \+ 5\.5 = 12\.10/ })).toBeVisible();
  await expect(page.locator('.primary-animation-readout')).toContainText('完整的和12.10');

  await page.locator('#answer-decimal-addition-1').fill('5.80');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了')).toBeVisible();
  await page.locator('#answer-decimal-addition-5').fill('12.18');
  await page.getByRole('button', { name: '检查答案' }).nth(4).click();
  await expect(page.getByText('答对了')).toHaveCount(2);
  await page.locator('#answer-decimal-addition-6').fill('12.10');
  await page.getByRole('button', { name: '检查答案' }).nth(5).click();
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.getByRole('button', { name: '都到百分位' }).click();
  await expect(page.locator('#parameter-hundredthsA')).toHaveValue('8');
  await expect(page.locator('#parameter-hundredthsB')).toHaveValue('7');
  await expect(page.getByRole('img', { name: /6\.68 \+ 5\.57 = 12\.25/ })).toBeVisible();

  await page.goto('/#/topic/primary-decimal-addition');
  await page.reload();
  await expect(page.getByRole('heading', { name: '小数加法中的数位对齐与进位', level: 1 })).toBeVisible();
  await expect(page.locator('#parameter-wholeA')).toHaveValue('6');
  await expect(page.getByRole('img', { name: /6\.68 \+ 5\.57 = 12\.25/ })).toBeVisible();
});
test('二次函数可调 a、b、c，显示顶点判别式并处理 a=0 退化', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('link', { name: /二次函数 y=ax²\+bx\+c 的图像与参数/ }).first().click();
  await expect(page).toHaveURL(/#\/topic\/junior-quadratic-function$/);
  await expect(page.getByRole('heading', { name: /二次函数 y=ax²\+bx\+c/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /二次函数.*两个实数零点/ })).toBeVisible();
  await expect(page.getByText(/顶点 \(1, -4\).*对称轴 x = 1/)).toBeVisible();

  const aSlider = page.locator('#parameter-a');
  await aSlider.focus();
  await page.keyboard.press('Home');
  await expect(aSlider).toHaveValue('-2');
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.focus();
  await page.keyboard.press('End');
  await expect(page.getByText(/最后判断与 x 轴的交点/)).toBeVisible();

  await aSlider.fill('0');
  await expect(page.getByText('a = 0，退化为一次函数')).toBeVisible();
  await page.locator('#answer-junior-quadratic-function-1').fill('1');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});


test('小数减法可逐位连续借位、校验参数边界、响应式公式并完成练习', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('link', { name: /小数减法中的数位对齐与退位/ }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-subtraction$/);
  await expect(page.getByRole('heading', { name: '小数减法中的数位对齐与退位', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('img', { name: /5\.13 − 2\.87 = 2\.26/ })).toBeVisible();
  const formula = page.locator('.formula-card .formula');
  await expect(formula.locator('.katex-html')).toBeVisible();
  await expect(formula.locator('.katex-error')).toHaveCount(0);
  await expect(formula.locator('.katex-html .mfrac')).toHaveCount(5);
  for (const width of [320, 390, 1265]) {
    await page.setViewportSize({ width, height: 844 });
    const formulaFits = await formula.evaluate((element) => {
      const bounds = element.getBoundingClientRect();
      const content = element.querySelector('.katex-html')?.getBoundingClientRect();
      return !!content && content.left >= bounds.left && content.right <= bounds.right;
    });
    expect(formulaFits, `小数减法公式应在 ${width}px 视口内完整显示`).toBe(true);
    const pageFits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
    expect(pageFits, `页面在 ${width}px 视口不应横向溢出`).toBe(true);
  }
  await page.setViewportSize({ width: 390, height: 844 });

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.focus();
  await page.keyboard.press('End');
  await expect(page.locator('[data-testid="decimal-borrow-hundredths"]')).toBeVisible();
  await expect(page.locator('[data-testid="decimal-borrow-tenths"]')).toBeVisible();
  await expect(page.locator('svg.decimal-subtraction-svg > text.primary-svg-label').first()).toHaveText('结果：5.13 − 2.87 = 2.26');
  await expect(page.getByTestId('decimal-subtraction-calculation')).toContainText('3+10−7=6 个百分之一');
  await expect(page.getByTestId('decimal-subtraction-calculation')).toContainText('1+10−1−8=2 个十分之一');
  await expect(page.getByTestId('decimal-subtraction-calculation')).toContainText('5−1−2=2 个个位');

  await page.getByRole('button', { name: 'A 到十分位，B 到百分位' }).click();
  await expect(page.locator('#parameter-hundredthsA')).toHaveCount(0);
  await expect(page.getByRole('img', { name: /5\.1 − 2\.87 = 2\.23/ })).toBeVisible();
  await expect(page.getByTestId('decimal-subtraction-padded-zero')).toHaveText('0');
  await expect(page.getByText(/百分位缺位时补 0（例如 5\.1 = 5\.10）/)).toBeVisible();
  await expect(page.getByTestId('decimal-borrow-hundredths')).toBeVisible();
  await expect(page.getByTestId('decimal-borrow-tenths')).toBeVisible();
  const mixedWholeA = page.locator('#parameter-wholeA');
  await mixedWholeA.focus();
  await page.keyboard.press('Home');
  await expect(page.getByRole('img', { name: /1\.1 − 2\.87 = −1\.77；A 小于 B，先按 B 减 A 求绝对差，再加负号/ })).toBeVisible();
  await expect(page.locator('.primary-animation-readout')).toContainText('−1.77');
  await mixedWholeA.focus();
  await page.keyboard.press('End');
  for (let step = 0; step < 4; step += 1) await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('img', { name: /5\.1 − 2\.87 = 2\.23/ })).toBeVisible();
  await page.getByRole('button', { name: '都到百分位' }).click();
  await expect(page.locator('#parameter-hundredthsA')).toHaveValue('3');
  await expect(page.getByRole('img', { name: /5\.13 − 2\.87 = 2\.26/ })).toBeVisible();

  const subtractionMode2 = page.getByRole('button', { name: 'A 到百分位，B 到十分位' });
  await subtractionMode2.click();
  await expect(subtractionMode2).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('img', { name: /5\.13 − 2\.8 = 2\.33/ })).toBeVisible();
  await expect(page.getByTestId('decimal-subtraction-padded-zero-b')).toHaveText('0');
  const paddingBounds = await page.getByTestId('decimal-subtraction-padding-caption-b').evaluate((element) => {
    const box = (element as SVGGraphicsElement).getBBox();
    return { x: box.x, y: box.y, right: box.x + box.width, bottom: box.y + box.height };
  });
  expect(paddingBounds.x).toBeGreaterThan(590);
  expect(paddingBounds.right).toBeLessThanOrEqual(760);
  expect(paddingBounds.y).toBeGreaterThanOrEqual(0);
  expect(paddingBounds.bottom).toBeLessThanOrEqual(430);
  await expect(page.getByText(/减数 B 只到十分位.*2\.8 = 2\.80/)).toBeVisible();
  await expect(page.locator('#parameter-hundredthsB')).toHaveCount(0);
  await expect(page.locator('#parameter-tenthsB')).toBeVisible();
  await page.locator('#parameter-wholeA').focus();
  await page.keyboard.press('Home');
  await expect(page.getByRole('img', { name: /1\.13 − 2\.8 = −1\.67；A 小于 B，先按 B 减 A 求绝对差，再加负号/ })).toBeVisible();
  await expect(page.locator('.primary-animation-readout')).toContainText('−1.67');
  await page.locator('#parameter-wholeA').fill('5');
  await expect(page.getByRole('img', { name: /5\.13 − 2\.8 = 2\.33/ })).toBeVisible();
  await page.getByRole('button', { name: '都到百分位' }).click();
  await expect(page.locator('#parameter-hundredthsB')).toHaveValue('7');
  await expect(page.getByRole('img', { name: /5\.13 − 2\.87 = 2\.26/ })).toBeVisible();

  const bothTenths = page.getByRole('button', { name: '都到十分位' });
  await bothTenths.click();
  await expect(bothTenths).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#parameter-hundredthsA')).toHaveCount(0);
  await expect(page.locator('#parameter-hundredthsB')).toHaveCount(0);
  await expect(page.getByTestId('decimal-subtraction-padded-zero')).toHaveText('0');
  await expect(page.getByTestId('decimal-subtraction-padded-zero-b')).toHaveText('0');
  await expect(page.getByRole('img', { name: /5\.1 − 2\.8 = 2\.30.*A 和 B 都只到十分位，两个百分位均补零/ })).toBeVisible();
  await expect(page.getByText(/双十分位模式：A 和 B 都只到十分位/)).toBeVisible();
  await page.locator('#parameter-wholeA').focus();
  await page.keyboard.press('Home');
  await expect(page.getByRole('img', { name: /1\.1 − 2\.8 = −1\.70；A 小于 B，先按 B 减 A 求绝对差，再加负号/ })).toBeVisible();
  await expect(page.locator('.primary-animation-readout')).toContainText('−1.70');
  await page.locator('#parameter-wholeA').fill('5');
  await expect(page.getByRole('img', { name: /5\.1 − 2\.8 = 2\.30/ })).toBeVisible();
  await page.getByRole('button', { name: '都到百分位' }).click();
  await expect(page.locator('#parameter-hundredthsA')).toHaveValue('3');
  await expect(page.locator('#parameter-hundredthsB')).toHaveValue('7');
  await expect(page.getByRole('img', { name: /5\.13 − 2\.87 = 2\.26/ })).toBeVisible();

  const wholeA = page.locator('#parameter-wholeA');
  const wholeB = page.locator('#parameter-wholeB');
  await expect(wholeA).toHaveAttribute('min', '1');
  await expect(wholeA).toHaveAttribute('max', '9');
  await wholeB.focus();
  await page.keyboard.press('Home');
  await page.locator('#parameter-tenthsB').focus();
  await page.keyboard.press('Home');
  await page.locator('#parameter-hundredthsB').focus();
  await page.keyboard.press('Home');
  await wholeA.focus();
  await page.keyboard.press('Home');
  await expect(wholeA).toHaveValue('1');
  await expect(page.getByRole('img', { name: /1\.13 − 1\.00 = 0\.13/ })).toBeVisible();
  await wholeA.focus();
  await page.keyboard.press('End');
  await expect(wholeA).toHaveValue('9');
  await expect(page.getByRole('img', { name: /9\.13 − 1\.00 = 8\.13/ })).toBeVisible();
  await page.locator('#parameter-hundredthsA').focus();
  await page.keyboard.press('Home');
  await expect(page.getByRole('img', { name: /9\.10 − 1\.00 = 8\.10/ })).toBeVisible();
  await page.keyboard.press('End');
  await expect(page.getByRole('img', { name: /9\.19 − 1\.00 = 8\.19/ })).toBeVisible();
  await wholeB.focus();
  await page.keyboard.press('End');
  await page.locator('#parameter-tenthsB').focus();
  await page.keyboard.press('End');
  await page.locator('#parameter-hundredthsB').focus();
  await page.keyboard.press('End');
  await expect(page.getByRole('img', { name: /9\.19 − 9\.99 = −0\.80/ })).toBeVisible();

  await page.locator('#answer-decimal-subtraction-1').fill('2.26');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了')).toBeVisible();
  await page.locator('#answer-decimal-subtraction-6').fill('2.30');
  await page.getByRole('button', { name: '检查答案' }).nth(5).click();
  await expect(page.getByText('答对了')).toHaveCount(2);
  await page.goto('/#/topic/primary-decimal-subtraction');
  await page.reload();
  await expect(page.getByRole('img', { name: /5\.13 − 2\.87 = 2\.26/ })).toBeVisible();
  await expect(page.locator('#parameter-wholeA')).toHaveValue('5');
});

test('比的意义与比值可从首页进入，显示顺序/公式、默认和滑块读数、零前项并完成三道练习', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const topicLink = page.getByRole('link', { name: /比的意义与比值/ }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-ratio-meaning$/);
  await expect(page.getByRole('heading', { name: '比的意义与比值', level: 1 })).toBeVisible();
  await expect(page.getByText(/比是有顺序的两个量的比较/)).toBeVisible();
  await expect(page.getByText(/比值是前项除以后项所得的商/)).toBeVisible();

  const formula = page.locator('.formula-card .formula');
  await expect(formula.locator('.katex-html')).toBeVisible();
  await expect(page.getByRole('math', { name: /公式：a:b=a\\div b=\\frac\{a\}\{b\}/ })).toBeVisible();

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.focus();
  await page.keyboard.press('Home');
  await expect(page.getByTestId('ratio-step-count')).not.toBeVisible();
  await expect(page.getByTestId('ratio-step-quotient')).not.toBeVisible();
  await page.keyboard.press('End');
  const animationReadout = page.getByRole('img', { name: /红球数 6 个，蓝球数 4 个.*6 : 4.*最简整数比为 3 : 2.*6 ÷ 4 = 3\/2 = 1\.5/ });
  await expect(animationReadout).toBeVisible();
  await expect(page.getByTestId('ratio-step-count')).toBeVisible();
  await expect(page.getByTestId('ratio-step-write')).toBeVisible();
  await expect(page.getByTestId('ratio-step-simplify')).toBeVisible();
  await expect(page.getByTestId('ratio-step-quotient')).toBeVisible();

  const redSlider = page.locator('#parameter-redCount');
  const blueSlider = page.locator('#parameter-blueCount');
  await expect(redSlider).toHaveValue('6');
  await expect(blueSlider).toHaveValue('4');
  await redSlider.focus();
  await page.keyboard.press('Home');
  await expect(page.getByRole('img', { name: /红球数 0 个，蓝球数 4 个.*0 : 4.*比值.*0/ })).toBeVisible();
  await redSlider.focus();
  await page.keyboard.press('End');
  await blueSlider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('img', { name: /红球数 12 个，蓝球数 5 个.*12 : 5/ })).toBeVisible();

  await redSlider.focus();
  await page.keyboard.press('Home');
  await page.keyboard.press('ArrowRight');
  await blueSlider.focus();
  await page.keyboard.press('Home');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('img', { name: /1 ÷ 3 = 1\/3 ≈ 0\.333333/ })).toBeVisible();

  await expect(page.locator('#answer-ratio-meaning-1')).toHaveAttribute('inputmode', 'text');
  await page.locator('#answer-ratio-meaning-1').fill('6：4');
  await page.getByRole('button', { name: '检查答案' }).nth(0).click();
  await expect(page.getByText('答对了')).toHaveCount(1);
  await page.locator('#answer-ratio-meaning-2').fill('3:2');
  await page.getByRole('button', { name: '检查答案' }).nth(1).click();
  await expect(page.getByText('答对了')).toHaveCount(2);
  await page.locator('#answer-ratio-meaning-3').fill('1.5');
  await page.getByRole('button', { name: '检查答案' }).nth(2).click();
  await expect(page.getByText('答对了')).toHaveCount(3);
});

test('百分数的意义可从首页进入，验证公式、百分格进度、键盘边界和三道练习', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const topicLink = page.getByRole('link', { name: '百分数的意义' }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-percent-meaning$/);
  await expect(page.getByRole('heading', { name: '百分数的意义', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText(/34%.*34\/100.*0\.34/).first()).toBeVisible();

  const formula = page.getByRole('math', { name: /公式：p\\%=\\frac\{p\}\{100\}/ });
  await expect(formula).toBeVisible();
  await expect(formula.locator('.katex-html')).toBeVisible();
  await expect(formula.locator('.katex-error')).toHaveCount(0);

  const animation = page.getByRole('img', { name: /目标 34%.*当前 0%/ });
  await expect(animation).toBeVisible();
  await expect(page.getByTestId('percent-grid-cell')).toHaveCount(100);
  await expect(page.locator('[data-testid="percent-grid-cell"][data-filled="true"], [data-testid="percent-grid-cell"][data-filled="false"]')).toHaveCount(100);

  const targetSlider = page.locator('#parameter-targetPercent');
  await targetSlider.focus();
  await page.keyboard.press('Home');
  await expect(targetSlider).toHaveValue('0');
  await expect(page.getByRole('img', { name: /目标 0%.*当前 0%/ })).toBeVisible();
  await targetSlider.focus();
  await page.keyboard.press('End');
  await expect(targetSlider).toHaveValue('100');
  await expect(page.getByRole('img', { name: /目标 100%.*当前 0%/ })).toBeVisible();
  await targetSlider.focus();
  await page.keyboard.press('Home');
  await page.keyboard.press('ArrowRight');
  await expect(targetSlider).toHaveValue('1');
  await page.keyboard.press('End');
  await page.keyboard.press('ArrowLeft');
  await expect(targetSlider).toHaveValue('99');

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.focus();
  await page.keyboard.press('Home');
  await expect(page.getByTestId('percent-readout')).toContainText('当前百分数0%');
  await progress.focus();
  await page.keyboard.press('End');
  await expect(page.getByTestId('percent-readout')).toContainText('当前百分数99%');

  await targetSlider.fill('90');
  await expect(page.getByRole('img', { name: /目标 90%.*当前 90%/ })).toBeVisible();
  await expect(page.getByTestId('percent-readout')).toContainText('0.90');
  await targetSlider.fill('9');
  await expect(page.getByRole('img', { name: /目标 9%.*当前 9%/ })).toBeVisible();
  await expect(page.getByTestId('percent-readout')).toContainText('0.09');

  const answers = ['25%；25/100；0.25', '9%；9/100', '90%；0.90'];
  for (const [index, answer] of answers.entries()) {
    await page.locator(`#answer-percent-meaning-${index + 1}`).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
    await expect(page.getByText('答对了')).toHaveCount(index + 1);
  }

  await page.goto('/MathPhysics-3D/topic/primary-percent-meaning');
  await expect(page).toHaveURL(/#\/topic\/primary-percent-meaning$/);
  await expect(page.getByRole('heading', { name: '百分数的意义', level: 1 })).toBeVisible();
  await expect(page.getByRole('img', { name: /目标 34%.*当前 0%/ })).toBeVisible();
});
