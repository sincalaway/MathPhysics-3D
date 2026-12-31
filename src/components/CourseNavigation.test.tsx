import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { topics } from '../data/topics';
import { CourseNavigation } from './CourseNavigation';

describe('课程目录导航', () => {
  it('以学段学科、课程主题、知识点三级呈现全部现有主题', () => {
    const { container } = render(<MemoryRouter><CourseNavigation /></MemoryRouter>);
    fireEvent.click(container.querySelector('.course-catalog-trigger') as HTMLElement);

    const stages = Array.from(container.querySelectorAll('.course-catalog-stage > summary'));
    expect(stages).toHaveLength(5);
    stages.forEach((stage) => fireEvent.click(stage));
    const chapters = Array.from(container.querySelectorAll('.course-catalog-chapter > summary'));
    expect(chapters.length).toBeGreaterThan(0);
    chapters.forEach((chapter) => fireEvent.click(chapter));

    expect(container.querySelectorAll('.course-catalog-chapter a[href^="/topic/"]')).toHaveLength(topics.length);
    expect(screen.getByText(`${topics.length} 项`)).toBeInTheDocument();
    expect(container.querySelector('.course-catalog-footnote')).toHaveTextContent('教材编排仍以各主题说明为准');
  }, 30_000);

  it('可按课程主题打开第三层知识点并进入对应专题', () => {
    const { container } = render(<MemoryRouter><CourseNavigation /></MemoryRouter>);
    fireEvent.click(container.querySelector('.course-catalog-trigger') as HTMLElement);
    fireEvent.click(screen.getByText('高中物理', { exact: true }));
    fireEvent.click(screen.getByText('直流电路 · 电容器充电', { exact: true }));

    const topicLink = screen.getByRole('link', { name: '理想 RC 电路的电容充电' });
    expect(topicLink).toHaveAttribute('href', '/topic/senior-rc-charging');
    fireEvent.click(topicLink);
    expect(container.querySelector('.course-catalog-menu')).not.toHaveAttribute('open');
    expect(container.querySelector('.course-catalog-trigger')).toHaveFocus();
  });

  it('Escape 关闭整个菜单并恢复焦点，点击菜单外也会关闭', () => {
    const { container } = render(<MemoryRouter><CourseNavigation /></MemoryRouter>);
    const menu = container.querySelector('.course-catalog-menu') as HTMLDetailsElement;
    const trigger = container.querySelector('.course-catalog-trigger') as HTMLElement;
    fireEvent.click(trigger);
    fireEvent.click(screen.getByText('高中物理', { exact: true }));
    fireEvent.keyDown(menu, { key: 'Escape' });

    expect(menu).not.toHaveAttribute('open');
    expect(trigger).toHaveFocus();

    fireEvent.click(trigger);
    fireEvent.pointerDown(document.body);
    expect(menu).not.toHaveAttribute('open');
  });

  it('详情页专题打开目录时自动展开完整路径并标记当前页', async () => {
    const { container } = render(<MemoryRouter><CourseNavigation currentTopicId="senior-rc-charging" /></MemoryRouter>);
    fireEvent.click(container.querySelector('.course-catalog-trigger') as HTMLElement);

    await waitFor(() => {
      expect(container.querySelector('.course-catalog-stage.is-current-path')).toHaveTextContent('高中物理');
      expect(container.querySelector('.course-catalog-chapter.is-current-path')).toHaveAttribute('open');
    });
    expect(screen.getByRole('link', { name: /理想 RC 电路的电容充电/ })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: /理想 RC 电路的电容充电/ })).toHaveTextContent('当前');

    fireEvent.click(container.querySelector('.course-catalog-stage.is-current-path > summary') as HTMLElement);
    expect(container.querySelector('.course-catalog-stage.is-current-path')).not.toHaveAttribute('open');
  });

  it('未知专题不会误标或自动展开任何路径', async () => {
    const { container } = render(<MemoryRouter><CourseNavigation currentTopicId="unknown-topic" /></MemoryRouter>);
    fireEvent.click(container.querySelector('.course-catalog-trigger') as HTMLElement);

    await waitFor(() => expect(container.querySelectorAll('.is-current-path')).toHaveLength(0));
    expect(container.querySelector('[aria-current="page"]')).toBeNull();
  });
});
