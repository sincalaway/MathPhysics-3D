import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PracticeCard } from './PracticeCard';

const exercises = [{
  id: 'area-check',
  prompt: '长 7 cm、宽 3 cm 的长方形面积是多少？',
  answer: '21',
  explanation: '面积 = 长 × 宽 = 7 × 3 = 21 cm²。',
}];

describe('基础练习', () => {
  it('可以提交答案、显示订正提示，再修改并核对正确答案', () => {
    render(<PracticeCard exercises={exercises} />);
    const input = screen.getByRole('textbox', { name: '练习答案' });
    fireEvent.change(input, { target: { value: '18' } });
    fireEvent.click(screen.getByRole('button', { name: '检查答案' }));
    expect(screen.getByText('再想一想')).toBeInTheDocument();
    expect(screen.getByText(/答案是 21/)).toBeInTheDocument();

    fireEvent.change(input, { target: { value: '21' } });
    expect(screen.queryByText('再想一想')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '检查答案' }));
    expect(screen.getByText('答对了')).toBeInTheDocument();
    expect(screen.getByText('面积 = 长 × 宽 = 7 × 3 = 21 cm²。')).toBeInTheDocument();
  });

  it('没有练习的数据不渲染空壳卡片', () => {
    const { container } = render(<PracticeCard exercises={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('纯数字答案使用小数键盘，包含 π 和单位时使用文字键盘', () => {
    const { rerender } = render(<PracticeCard exercises={exercises} />);
    expect(screen.getByRole('textbox', { name: '练习答案' })).toHaveAttribute('inputmode', 'decimal');
    rerender(<PracticeCard exercises={[{ id: 'cylinder', prompt: '求侧面积', answer: '8π cm²', explanation: '侧面积为 8π cm²。' }]} />);
    const input = screen.getByRole('textbox', { name: '练习答案' });
    expect(input).toHaveAttribute('inputmode', 'text');
    fireEvent.change(input, { target: { value: '8π cm²' } });
    fireEvent.click(screen.getByRole('button', { name: '检查答案' }));
    expect(screen.getByText('答对了')).toBeInTheDocument();
  });

  it('比题允许中文冒号，并使用支持输入冒号的文字键盘模式', () => {
    render(<PracticeCard exercises={[{ id: 'ratio', prompt: '写出红:蓝的比', answer: '6:4', explanation: '保持顺序。' }]} />);
    const input = screen.getByRole('textbox', { name: '练习答案' });
    expect(input).toHaveAttribute('inputmode', 'text');
    fireEvent.change(input, { target: { value: '6：4' } });
    fireEvent.click(screen.getByRole('button', { name: '检查答案' }));
    expect(screen.getByText('答对了')).toBeInTheDocument();
  });

  it('坐标题提供文字键盘并接受全角括号及常用负号', () => {
    render(<PracticeCard exercises={[{ id: 'coordinates', prompt: '写出焦点坐标', answer: '(−5,0)，(5,0)', explanation: '左右两个焦点。' }]} />);
    const input = screen.getByRole('textbox', { name: '练习答案' });
    expect(input).toHaveAttribute('inputmode', 'text');
    fireEvent.change(input, { target: { value: '（-50），（50）' } });
    fireEvent.click(screen.getByRole('button', { name: '检查答案' }));
    expect(screen.getByText('再想一想')).toBeInTheDocument();
    fireEvent.change(input, { target: { value: '（-5，0），（5，0）' } });
    fireEvent.click(screen.getByRole('button', { name: '检查答案' }));
    expect(screen.getByText('答对了')).toBeInTheDocument();
  });
});
