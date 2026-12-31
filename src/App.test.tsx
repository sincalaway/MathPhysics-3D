import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';
import { useLearningStore } from './stores/learningStore';
import { topics } from './data/topics';

describe('应用流程', () => {
  beforeEach(() => {
    useLearningStore.persist.clearStorage();
    useLearningStore.setState({ favoriteTopicIds: [], completedTopicIds: [] });
  });

  it('首页与全局界面说明课程导航和审核状态，不显示过时阶段提示', () => {
    const { container } = render(<App />);
    expect(container.querySelector('.nav-stage')).toHaveTextContent('课程与体验持续完善');
    expect(container.querySelector('.hero-copy p')).toHaveTextContent('按学段、学科和章节浏览课程');
    expect(container.querySelector('.hero-copy p')).toHaveTextContent('已有知识仍待学科审核');
    expect(container.querySelector('.scope-note')).toHaveTextContent('课程内容持续完善中');
    expect(container.querySelector('.scope-note')).toHaveTextContent('所有记录仍需教材版本映射与学科审核');
    expect(container.querySelector('.site-footer')).toHaveTextContent('已有知识内容仍待学科审核');
    expect(container.textContent).not.toMatch(/阶段七|阶段 07|STAGE 07/);
  });

  it('支持搜索、Ctrl/Cmd+K 聚焦、进入详情并实时调整模型参数', async () => {
    const { container } = render(<App />);

    const search = screen.getByRole('searchbox', { name: '搜索知识点、公式或符号' });
    expect(screen.getByRole('heading', { name: /让公式/ })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    expect(search).toHaveFocus();

    fireEvent.change(search, { target: { value: 's=vt' } });
    expect(container.querySelector('.library-section .result-count')).toHaveTextContent(`01 / ${topics.length}`);
    const topicLink = container.querySelector('.library-section a[href="#/topic/uniform-motion"]');
    expect(topicLink).not.toBeNull();
    fireEvent.click(topicLink as HTMLAnchorElement);

    expect(await screen.findByRole('heading', { name: '路程、速度与时间：匀速直线运动', level: 1 })).toBeInTheDocument();
    expect(await screen.findByText('6 m/s')).toBeInTheDocument();

    const speedSlider = document.getElementById('parameter-speed');
    expect(speedSlider).not.toBeNull();
    fireEvent.change(speedSlider as HTMLInputElement, { target: { value: '8' } });
    expect(screen.getByText('8 m/s')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '播放动画' }));
    expect(screen.getByText('演示进行中')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '暂停动画' }));
    expect(screen.getByText('准备就绪')).toBeInTheDocument();
  }, 10_000);

  it('从阶段二目录进入小学数学详情并提交练习', async () => {
    const { container } = render(<App />);
    expect(container.querySelector('#primary-catalog-heading')?.textContent).toBe('小学数学 · 一至六年级');
    expect(container.textContent).toContain('一年级');

    const topicLink = container.querySelector('a[href*="primary-fraction-comparison"]');
    expect(topicLink).not.toBeNull();
    fireEvent.click(topicLink as HTMLAnchorElement);
    await screen.findByText('分数的意义与同分母比较');
    await waitFor(() => {
      expect(container.querySelector('#answer-fraction-same-denominator-1')).not.toBeNull();
    }, { timeout: 10_000 });
    const answer = container.querySelector('#answer-fraction-same-denominator-1');
    expect(answer).not.toBeNull();
    fireEvent.change(answer as HTMLInputElement, { target: { value: '7/8' } });
    fireEvent.click(container.querySelector('.practice-submit') as HTMLButtonElement);
    expect(screen.getByText('答对了')).toBeInTheDocument();
  });

  it('从阶段三初中目录进入方程详情并提交练习', async () => {
    const { container } = render(<App />);
    expect(container.querySelector('#junior-catalog-heading')?.textContent).toBe('初中数学 · 七至九年级');
    expect(container.textContent).toContain('第四学段 · 7–9 年级');

    const topicLink = container.querySelector('a[href*="junior-linear-equation"]');
    expect(topicLink).not.toBeNull();
    fireEvent.click(topicLink as HTMLAnchorElement);
    expect(await screen.findByRole('heading', { name: '一元一次方程的等式变形', level: 1 })).toBeInTheDocument();

    const answer = container.querySelector('#answer-junior-linear-equation-1');
    expect(answer).not.toBeNull();
    fireEvent.change(answer as HTMLInputElement, { target: { value: '5' } });
    fireEvent.click(container.querySelector('.practice-submit') as HTMLButtonElement);
    expect(screen.getByText('答对了')).toBeInTheDocument();
  });

  it('从阶段四高中目录进入单位圆详情并提交三角函数练习', async () => {
    const { container } = render(<App />);
    expect(container.querySelector('#senior-catalog-heading')?.textContent).toBe('高中数学 · 分批建设');
    expect(container.textContent).toContain('不表示已经建立完整高中数学目录');

    const topicLink = container.querySelector('a[href*="senior-unit-circle-trigonometry"]');
    expect(topicLink).not.toBeNull();
    fireEvent.click(topicLink as HTMLAnchorElement);
    expect(await screen.findByRole('heading', { name: '单位圆上的三角函数', level: 1 })).toBeInTheDocument();
    expect(container.textContent).toContain('高中数学 · 阶段四');

    const answer = container.querySelector('#answer-senior-unit-circle-trigonometry-1');
    expect(answer).not.toBeNull();
    fireEvent.change(answer as HTMLInputElement, { target: { value: '1' } });
    fireEvent.click(container.querySelector('.practice-submit') as HTMLButtonElement);
    expect(screen.getByText('答对了')).toBeInTheDocument();
  });

  it('从阶段五初中物理目录进入密度详情并提交练习', async () => {
    const { container } = render(<App />);
    expect(container.querySelector('#junior-physics-catalog-heading')?.textContent).toBe('初中物理 · 已有44项');
    expect(container.textContent).toContain('后续阶段五范围');

    const topicLink = container.querySelector('a[href*="junior-density"]');
    expect(topicLink).not.toBeNull();
    fireEvent.click(topicLink as HTMLAnchorElement);
    expect(await screen.findByRole('heading', { name: '密度与排水法测体积', level: 1 })).toBeInTheDocument();
    expect(container.textContent).toContain('初中物理 · 阶段五');
    expect(container.textContent).toContain('2.70 g/cm³');

    const answer = container.querySelector('#answer-junior-density-1');
    expect(answer).not.toBeNull();
    fireEvent.change(answer as HTMLInputElement, { target: { value: '2.7' } });
    fireEvent.click(container.querySelector('.practice-submit') as HTMLButtonElement);
    expect(screen.getByText('答对了')).toBeInTheDocument();
  });

  it('初中物理液体压强主题显示表压与总压强区别，并可调参和提交练习', async () => {
    window.history.replaceState(null, '', '/topic/junior-liquid-pressure');
    const { container } = render(<App />);
    expect(window.location.hash).toBe('#/topic/junior-liquid-pressure');
    expect(await screen.findByRole('heading', { name: '液体内部压强与深度关系', level: 1 })).toBeInTheDocument();
    expect(screen.getByText('草稿 · 尚未学科审核')).toBeInTheDocument();
    expect(container.textContent).toContain('Δp=ρgh');
    expect(container.textContent).toContain('p=p₀+ρgh');
    expect(container.textContent).toContain('OpenStax');
    expect(container.textContent).toContain('浮力与阿基米德原理');

    fireEvent.change(screen.getByRole('slider', { name: '动画进度' }), { target: { value: '1' } });
    expect(await screen.findByTestId('liquid-pressure-readout')).toHaveTextContent('5.00 m');
    expect(screen.getByTestId('liquid-pressure-readout')).toHaveTextContent('49,000 Pa');
    fireEvent.change(document.getElementById('parameter-liquidDensity') as HTMLInputElement, { target: { value: '1200' } });
    expect(screen.getByTestId('liquid-pressure-readout')).toHaveTextContent('58,800 Pa');
    fireEvent.change(document.getElementById('parameter-depth') as HTMLInputElement, { target: { value: '2' } });
    expect(screen.getByTestId('liquid-pressure-readout')).toHaveTextContent('23,520 Pa');

    const answer = container.querySelector('#answer-junior-liquid-pressure-1');
    expect(answer).not.toBeNull();
    fireEvent.change(answer as HTMLInputElement, { target: { value: '39200' } });
    fireEvent.click(container.querySelector('.practice-submit') as HTMLButtonElement);
    expect(screen.getByText('答对了')).toBeInTheDocument();
  });

  it('初中物理杠杆主题显示力臂定义和净力矩，可调参并提交三道练习', async () => {
    window.history.replaceState(null, '', '/topic/junior-lever-balance');
    const { container } = render(<App />);
    expect(window.location.hash).toBe('#/topic/junior-lever-balance');
    expect(await screen.findByRole('heading', { name: '杠杆平衡条件与力臂', level: 1 })).toBeInTheDocument();
    expect(screen.getByText('草稿 · 尚未学科审核')).toBeInTheDocument();
    expect(container.textContent).toContain('力矩大小为 τ=rFsinθ');
    expect(container.textContent).toContain('净力矩 τ净=F₁l₁−F₂l₂');
    expect(await screen.findByTestId('lever-balance-readout')).toHaveTextContent('30 N·m');
    expect(screen.getByRole('img', { name: /净力矩 0 N·m，转动平衡/ })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: '杠杆平衡示意图，可横向滚动查看；聚焦后使用左右方向键' })).toHaveAttribute('tabindex', '0');

    fireEvent.change(document.getElementById('parameter-rightForce') as HTMLInputElement, { target: { value: '25' } });
    expect(screen.getByTestId('lever-balance-readout')).toHaveTextContent('+5 N·m');
    expect(screen.getByRole('img', { name: /逆时针转动趋势/ })).toBeInTheDocument();

    const answers = ['0', '15', '12'];
    for (const [index, value] of answers.entries()) {
      const input = container.querySelector(`#answer-junior-lever-balance-${index + 1}`);
      expect(input).not.toBeNull();
      fireEvent.change(input as HTMLInputElement, { target: { value } });
      fireEvent.click(container.querySelectorAll('.practice-submit')[index] as HTMLButtonElement);
      expect(screen.getAllByText('答对了').length).toBe(index + 1);
    }
  });

  it('阶段六目录包含动量守恒和圆周运动，详情页均提供专属演示和练习', async () => {
    const { container } = render(<App />);
    expect(container.querySelector('#senior-physics-catalog-heading')?.textContent).toBe('高中物理 · 首批55项');
    expect(container.textContent).toContain('55 种专属交互');
    expect(container.textContent).toContain('当前已实现的 55 项内容');
    expect(container.textContent).toContain('55 条记录均为草稿');
    expect(container.textContent).toContain('其他电磁学与波动内容');
    expect(container.textContent).toContain('电场、磁场、简谐振动和驻波等代表主题');
    expect(container.textContent).toContain('动量守恒：一维完全非弹性碰撞');
    expect(container.textContent).toContain('匀速圆周运动与向心加速度');
    expect(container.textContent).toContain('理想变压器：匝数比、电压与电流');
    expect(container.textContent).toContain('理想串联 RL 电路的通电暂态');
    expect(container.textContent).toContain('理想串联 RL 电路的断电暂态');
    expect(container.textContent).toContain('理想 LC 电路的电磁振荡');
    expect(container.textContent).toContain('欠阻尼串联 RLC 电路的自由振荡');
    expect(container.textContent).toContain('受迫串联 RLC 正弦稳态与共振');
    expect(container.textContent).toContain('临界与过阻尼串联 RLC 电路的自由响应');
    expect(container.textContent).toContain('静止介质中的一维声波多普勒效应');
    expect(container.textContent).toContain('康普顿散射：光子波长位移与电子反冲');
    expect(container.textContent).toContain('杨氏双缝干涉：路差、亮暗纹与小角条纹');
    expect(container.textContent).toContain('布儒斯特角与反射光的偏振');
    expect(container.textContent).toContain('衍射光栅：主极大、级次与角分散');
    expect(container.textContent).toContain('均匀弦上的横向正弦行波');

    fireEvent.click(container.querySelector('a[href*="senior-momentum-conservation-inelastic-collision"]') as HTMLAnchorElement);
    expect(await screen.findByRole('heading', { name: '动量守恒：一维完全非弹性碰撞', level: 1 })).toBeInTheDocument();
    expect(container.textContent).toContain('高中物理 · 阶段六');
    const momentumAnswer = container.querySelector('#answer-senior-momentum-conservation-inelastic-collision-1');
    expect(momentumAnswer).not.toBeNull();
    fireEvent.change(momentumAnswer as HTMLInputElement, { target: { value: '2' } });
    fireEvent.click(container.querySelector('.practice-submit') as HTMLButtonElement);
    expect(screen.getByText('答对了')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /返回知识库/ }));
    fireEvent.click(container.querySelector('a[href*="senior-uniform-circular-motion"]') as HTMLAnchorElement);
    expect(await screen.findByRole('heading', { name: '匀速圆周运动与向心加速度', level: 1 })).toBeInTheDocument();
    await screen.findByText('向心加速度 a_c');
    expect(container.textContent).toContain('向心加速度 a_c');
    expect(container.textContent).toContain('合径向力 F_c');
    const circularAnswer = container.querySelector('#answer-senior-uniform-circular-motion-1');
    expect(circularAnswer).not.toBeNull();
    fireEvent.change(circularAnswer as HTMLInputElement, { target: { value: '18' } });
    fireEvent.click(container.querySelector('.practice-submit') as HTMLButtonElement);
    expect(screen.getByText('答对了')).toBeInTheDocument();
  }, 15_000);

  it('阶段六新增匀强电场带电粒子主题可打开专属动画并提交带符号位移练习', async () => {
    const { container } = render(<App />);
    expect(container.textContent).toContain('匀强电场中的带电粒子运动');
    fireEvent.click(container.querySelector('a[href*="senior-uniform-electric-field-particle-motion"]') as HTMLAnchorElement);
    expect(await screen.findByRole('heading', { name: '匀强电场中的带电粒子运动', level: 1 })).toBeInTheDocument();
    expect(await screen.findByRole('img', { name: /匀强电场中的带电粒子运动/ })).toBeInTheDocument();
    expect(await screen.findByRole('region', { name: '匀强电场粒子运动图，可横向滚动查看；聚焦后使用左右方向键' })).toHaveAttribute('tabindex', '0');
    expect(container.textContent).toContain('qE/m');
    expect(container.textContent).toContain('碰到上/下极板');
    const answer = container.querySelector('#answer-senior-uniform-electric-field-particle-motion-1');
    expect(answer).not.toBeNull();
    fireEvent.change(answer as HTMLInputElement, { target: { value: '-0.02' } });
    fireEvent.click(container.querySelector('.practice-submit') as HTMLButtonElement);
    expect(screen.getByText('答对了')).toBeInTheDocument();
  });

  it('阶段六冲量主题显示默认读数、负冲量、零时长和零力，并支持练习提交', async () => {
    window.history.replaceState(null, '', '/topic/senior-impulse-momentum-1d');
    const { container } = render(<App />);
    expect(window.location.hash).toBe('#/topic/senior-impulse-momentum-1d');
    expect(await screen.findByRole('heading', { name: '一维冲量与动量变化', level: 1 })).toBeInTheDocument();
    expect(screen.getByText('草稿 · 尚未学科审核')).toBeInTheDocument();
    expect(container.textContent).toContain('OpenStax');
    expect(container.textContent).toContain('J=F̄ₙₑₜΔt');
    await waitFor(() => expect(container.querySelector('.formula-card .katex')).toBeInTheDocument());
    expect(await screen.findByRole('img', { name: /平均合外力 \+10\.0 牛.*冲量 \+8\.00 牛秒/ })).toBeInTheDocument();
    expect(await screen.findByTestId('impulse-momentum-readout')).toHaveTextContent('+8.00 N·s');
    expect(screen.getByTestId('impulse-momentum-readout')).toHaveTextContent('-6.00 kg·m/s');
    expect(screen.getByTestId('impulse-momentum-readout')).toHaveTextContent('+2.00 kg·m/s');
    expect(screen.getByTestId('impulse-momentum-readout')).toHaveTextContent('+1.00 m/s');

    fireEvent.change(document.getElementById('parameter-averageNetForce') as HTMLInputElement, { target: { value: '-10' } });
    expect(screen.getByTestId('impulse-momentum-readout')).toHaveTextContent('-8.00 N·s');
    expect(container.querySelector('.impulse-force-negative')).not.toBeNull();
    fireEvent.change(document.getElementById('parameter-duration') as HTMLInputElement, { target: { value: '0' } });
    expect(screen.getByTestId('impulse-momentum-readout')).toHaveTextContent('0.00 N·s');
    expect(screen.getByTestId('impulse-momentum-readout')).toHaveTextContent('-3.00 m/s');
    expect(screen.getByRole('img', { name: /零时长区间平均合外力不定义/ })).toBeInTheDocument();
    expect(screen.getByText('Δt=0 · 区间平均合外力不定义 · J=0 N·s')).toBeInTheDocument();
    expect(container.querySelector('.impulse-force-negative')).toBeNull();

    fireEvent.change(document.getElementById('parameter-averageNetForce') as HTMLInputElement, { target: { value: '0' } });
    fireEvent.change(document.getElementById('parameter-duration') as HTMLInputElement, { target: { value: '2' } });
    expect(screen.getByTestId('impulse-momentum-readout')).toHaveTextContent('0.00 N·s');
    expect(screen.getByTestId('impulse-momentum-readout')).toHaveTextContent('-3.00 m/s');
    expect(container.querySelector('.impulse-force-zero')).not.toBeNull();

    const answers = ['0', '3', '-2', '-1'];
    for (const [index, answer] of answers.entries()) {
      const input = container.querySelector(`#answer-senior-impulse-momentum-1d-${index + 1}`);
      expect(input).not.toBeNull();
      fireEvent.change(input as HTMLInputElement, { target: { value: answer } });
      fireEvent.click(container.querySelectorAll('.practice-submit')[index] as HTMLButtonElement);
      expect(screen.getAllByText('答对了').length).toBe(index + 1);
    }
  });

  it('可收藏并手动标记已学完，首页进度与状态筛选同步更新', async () => {
    const { container } = render(<App />);
    fireEvent.click(container.querySelector('a[href*="junior-density"]') as HTMLAnchorElement);
    expect(await screen.findByRole('heading', { name: '密度与排水法测体积', level: 1 })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '收藏此知识点' }));
    expect(screen.getByRole('button', { name: '取消收藏此知识点' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: '标记为已学完' }));
    expect(screen.getByRole('button', { name: '取消已学完标记' })).toHaveAttribute('aria-pressed', 'true');
    expect(JSON.parse(localStorage.getItem('mathphysics3d-learning-v1') ?? '{}').state.completedTopicIds).toEqual(['junior-density']);

    fireEvent.click(screen.getByRole('link', { name: /返回知识库/ }));
    expect(screen.getByRole('progressbar', { name: `学习进度：1 / ${topics.length} 项已学完` })).toHaveAttribute('value', '1');
    fireEvent.click(screen.getByRole('button', { name: '收藏' }));
    expect(container.querySelectorAll('.topic-card')).toHaveLength(1);
    expect(container.querySelector('.topic-card')).toHaveTextContent('已收藏');
    fireEvent.click(screen.getByRole('button', { name: '已学完' }));
    expect(container.querySelectorAll('.topic-card')).toHaveLength(1);
    expect(container.querySelector('.topic-card')).toHaveTextContent('已学完');
  }, 10_000);

  it('新增的小数数轴详情支持普通路径、参数调节和练习提交', async () => {
    window.history.replaceState(null, '', '/topic/primary-decimal-number-line');
    const { container } = render(<App />);
    expect(window.location.hash).toBe('#/topic/primary-decimal-number-line');
    expect(await screen.findByRole('heading', { name: '小数在数轴上的位置', level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '收藏此知识点' })).toBeInTheDocument();

    const valueSlider = document.getElementById('parameter-value');
    expect(valueSlider).not.toBeNull();
    fireEvent.change(valueSlider as HTMLInputElement, { target: { value: '1.6' } });
    expect(await screen.findByRole('img', { name: /目标值 1\.6/ })).toBeInTheDocument();
    fireEvent.change(screen.getByRole('slider', { name: '动画进度' }), { target: { value: '1' } });
    expect(await screen.findByRole('img', { name: /当前刻度 1\.6/ })).toBeInTheDocument();

    const answer = container.querySelector('#answer-decimal-number-line-1');
    expect(answer).not.toBeNull();
    fireEvent.change(answer as HTMLInputElement, { target: { value: '1.6' } });
    fireEvent.click(container.querySelector('.practice-submit') as HTMLButtonElement);
    expect(screen.getByText('答对了')).toBeInTheDocument();
  });

  it('新增的比的意义与比值详情支持默认值、滑块、零前项和三道练习', async () => {
    window.history.replaceState(null, '', '/topic/primary-ratio-meaning');
    const { container } = render(<App />);
    expect(window.location.hash).toBe('#/topic/primary-ratio-meaning');
    expect(await screen.findByRole('heading', { name: '比的意义与比值', level: 1 })).toBeInTheDocument();
    expect(container.textContent).toContain('红:蓝');
    expect(container.textContent).toContain('6:4');
    expect(container.textContent).toContain('3:2');
    expect(container.textContent).toContain('1.5');
    expect(await screen.findByRole('img', { name: /红球数 6 个，蓝球数 4 个/ })).toBeInTheDocument();

    const redSlider = document.getElementById('parameter-redCount');
    const blueSlider = document.getElementById('parameter-blueCount');
    expect(redSlider).toHaveValue('6');
    expect(blueSlider).toHaveValue('4');
    fireEvent.change(redSlider as HTMLInputElement, { target: { value: '0' } });
    expect(screen.getByRole('img', { name: /红球数 0 个，蓝球数 4 个.*0 : 4/ })).toBeInTheDocument();
    fireEvent.change(redSlider as HTMLInputElement, { target: { value: '6' } });
    fireEvent.change(blueSlider as HTMLInputElement, { target: { value: '5' } });
    expect(screen.getByRole('img', { name: /红球数 6 个，蓝球数 5 个.*6 : 5/ })).toBeInTheDocument();

    const answers = ['6:4', '3:2', '1.5'];
    for (const [index, answer] of answers.entries()) {
      const input = container.querySelector(`#answer-ratio-meaning-${index + 1}`);
      expect(input).not.toBeNull();
      fireEvent.change(input as HTMLInputElement, { target: { value: answer } });
      fireEvent.click(container.querySelectorAll('.practice-submit')[index] as HTMLButtonElement);
      expect(screen.getAllByText('答对了').length).toBe(index + 1);
    }
  });

  it('新增的百分数意义详情支持默认表示、百分格端点和三道练习', async () => {
    window.history.replaceState(null, '', '/topic/primary-percent-meaning');
    const { container } = render(<App />);
    expect(window.location.hash).toBe('#/topic/primary-percent-meaning');
    expect(await screen.findByRole('heading', { name: '百分数的意义', level: 1 })).toBeInTheDocument();
    expect(container.textContent).toContain('34%');
    expect(container.textContent).toContain('34/100');
    expect(container.textContent).toContain('0.34');
    const percentCells = await screen.findAllByTestId('percent-grid-cell');
    const percentSvg = percentCells[0].closest('svg');
    expect(percentSvg).toHaveAttribute('aria-label', expect.stringContaining('目标 34%'));
    expect(percentSvg).toHaveAttribute('aria-label', expect.stringContaining('当前 0%'));
    expect(percentCells).toHaveLength(100);

    const targetSlider = document.getElementById('parameter-targetPercent');
    expect(targetSlider).toHaveValue('34');
    fireEvent.change(targetSlider as HTMLInputElement, { target: { value: '0' } });
    expect(screen.getAllByTestId('percent-grid-cell')[0].closest('svg')).toHaveAttribute('aria-label', expect.stringContaining('目标 0%'));
    expect(screen.getAllByTestId('percent-grid-cell')[0].closest('svg')).toHaveAttribute('aria-label', expect.stringContaining('当前 0%'));
    fireEvent.change(targetSlider as HTMLInputElement, { target: { value: '100' } });
    expect(screen.getAllByTestId('percent-grid-cell')[0].closest('svg')).toHaveAttribute('aria-label', expect.stringContaining('目标 100%'));

    const progress = screen.getByRole('slider', { name: '动画进度' });
    fireEvent.change(progress, { target: { value: '0' } });
    expect(screen.getByTestId('percent-readout')).toHaveTextContent('当前百分数0%');
    fireEvent.change(progress, { target: { value: '1' } });
    expect(screen.getByTestId('percent-readout')).toHaveTextContent('当前百分数100%');
    expect(screen.getAllByTestId('percent-grid-cell')[0].closest('svg')).toHaveAttribute('aria-label', expect.stringContaining('当前 100%'));

    const answers = ['25%；25/100；0.25', '9%；9/100', '90%；0.90'];
    for (const [index, answer] of answers.entries()) {
      const input = container.querySelector(`#answer-percent-meaning-${index + 1}`);
      expect(input).not.toBeNull();
      fireEvent.change(input as HTMLInputElement, { target: { value: answer } });
      fireEvent.click(container.querySelectorAll('.practice-submit')[index] as HTMLButtonElement);
      expect(screen.getAllByText('答对了').length).toBe(index + 1);
    }
  });

  it('新增的百分率主题支持约分、超过 100% 的参数和三道练习', async () => {
    window.history.replaceState(null, '', '/topic/primary-percent-rate');
    const { container } = render(<App />);
    expect(window.location.hash).toBe('#/topic/primary-percent-rate');
    expect(await screen.findByRole('heading', { name: '一个数是另一个数的百分之几', level: 1 })).toBeInTheDocument();
    expect(screen.getByText('草稿 · 尚未学科审核')).toBeInTheDocument();
    expect(container.textContent).toContain('A/N');
    expect(container.textContent).toContain('百分率可以超过 100%');
    await screen.findByRole('img', { name: /基准量 60 对应 100%.*比较量 40.*目标百分率 ≈66\.67%/ });

    const reference = document.getElementById('parameter-reference');
    const compared = document.getElementById('parameter-compared');
    expect(reference).toHaveValue('60');
    expect(compared).toHaveValue('40');
    fireEvent.change(reference as HTMLInputElement, { target: { value: '50' } });
    fireEvent.change(compared as HTMLInputElement, { target: { value: '80' } });
    expect(await screen.findByRole('img', { name: /基准量 50 对应 100%.*比较量 80.*目标百分率 160%/ })).toBeInTheDocument();

    const answers = ['50%', '160%', '0%'];
    for (const [index, answer] of answers.entries()) {
      const input = container.querySelector(`#answer-percent-rate-${index + 1}`);
      expect(input).not.toBeNull();
      fireEvent.change(input as HTMLInputElement, { target: { value: answer } });
      fireEvent.click(container.querySelectorAll('.practice-submit')[index] as HTMLButtonElement);
      expect(screen.getAllByText('答对了').length).toBe(index + 1);
    }
  });

  it('焦距内凸透镜虚像草稿可打开动画、调整参数并提交练习', async () => {
    window.history.replaceState(null, '', '/topic/junior-converging-lens-virtual-image');
    const { container } = render(<App />);
    expect(window.location.hash).toBe('#/topic/junior-converging-lens-virtual-image');
    expect(await screen.findByRole('heading', { name: '理想凸透镜成像：物体位于焦距内', level: 1 })).toBeInTheDocument();
    expect(screen.getByText('草稿 · 尚未学科审核')).toBeInTheDocument();
    expect(await screen.findByRole('img', { name: /有符号像距 -0\.25 米.*正立放大的虚像/ })).toBeInTheDocument();
    expect(container.textContent).toContain('反向延长线');

    fireEvent.change(document.getElementById('parameter-focalLength') as HTMLInputElement, { target: { value: '0.5' } });
    fireEvent.change(document.getElementById('parameter-objectDistance') as HTMLInputElement, { target: { value: '0.3' } });
    expect(screen.getByTestId('converging-lens-virtual-readout')).toHaveTextContent('-0.75 m');
    expect(screen.getByTestId('converging-lens-virtual-readout')).toHaveTextContent('2.50');

    const answer = container.querySelector('#answer-junior-converging-lens-virtual-image-1');
    expect(answer).not.toBeNull();
    fireEvent.change(answer as HTMLInputElement, { target: { value: '-10' } });
    fireEvent.click(container.querySelector('.practice-submit') as HTMLButtonElement);
    expect(screen.getByText('答对了')).toBeInTheDocument();
  });
});

  it('新增匀强电场电势专题显示公式、单位、位置扫描动画与练习', async () => {
    const { container } = render(<App />);
    expect(container.textContent).toContain('平行板间匀强电场的电势与电势能');
    fireEvent.click(container.querySelector('a[href*="senior-uniform-electric-potential"]') as HTMLAnchorElement);
    expect(await screen.findByRole('heading', { name: '平行板间匀强电场的电势与电势能', level: 1 })).toBeInTheDocument();
    expect(await screen.findByRole('img', { name: /理想平行板间匀强电场电势示意/ })).toBeInTheDocument();
    expect(container.textContent).toContain('位置/讲解进度');
    expect(container.textContent).toContain('μJ'); expect(container.textContent).toContain('mN');
    const answer = container.querySelector('#answer-senior-uniform-electric-potential-1');
    expect(answer).not.toBeNull(); fireEvent.change(answer as HTMLInputElement, { target: { value: '80' } });
    fireEvent.click(container.querySelector('.practice-submit') as HTMLButtonElement);
    expect(screen.getByText('答对了')).toBeInTheDocument();
  });
