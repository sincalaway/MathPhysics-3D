import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorUniformFieldInductionAnimation';
import type { AnimationProps } from './types';
import '../styles.css';
const base: AnimationProps = { params:{turns:20,areaM2:.02,initialFieldT:.1,finalFieldT:.5,durationS:.5,resistanceOhm:5}, progress:.5, quality:'medium' };
describe('感应动画',()=>{
 it('显示默认带符号读数',()=>{render(<Animation {...base}/>); expect(screen.getByTestId('senior-uniform-field-induction-2d')).toHaveAttribute('data-change-sign','1'); expect(screen.getByText('−0.320 V')).toBeInTheDocument();});
 it('变化为零时无方向箭头',()=>{const {container}=render(<Animation {...base} params={{...base.params,finalFieldT:.1}}/>); expect(screen.getAllByText('不存在')).toHaveLength(2); expect(container.querySelector('[data-testid="induction-current-arrow"]')).not.toBeInTheDocument(); expect(container.querySelectorAll('[data-testid="induction-field-symbol"]')).toHaveLength(6);});
 it('B=0 不绘制点叉且跨零仍按变化率给出明确法向',()=>{const {container}=render(<Animation {...base} progress={0.5} params={{...base.params,initialFieldT:-.1,finalFieldT:.1}}/>); const stage=screen.getByTestId('senior-uniform-field-induction-2d'); expect(stage).toHaveAttribute('data-field-sign','0'); expect(container.querySelectorAll('[data-testid="induction-field-symbol"]')).toHaveLength(0); expect(screen.getByText(/B =0：无方向符号/)).toBeInTheDocument(); expect(screen.getByText(/感应场指向负法向（入屏）/)).toBeInTheDocument(); expect(container.querySelector('[data-testid="induction-current-arrow"]')?.getAttribute('d')).toContain('M350 200');});
 it('反向变化率反转电流并使用同一椭圆的相反弧线',()=>{const {container}=render(<Animation {...base} params={{...base.params,initialFieldT:.5,finalFieldT:.1}}/>); expect(screen.getByTestId('senior-uniform-field-induction-2d')).toHaveAttribute('data-current-direction','counterclockwise'); expect(container.querySelector('[data-testid="induction-current-arrow"]')?.getAttribute('d')).toContain('M160 200');});
});
