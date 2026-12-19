import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, GraduationCap, Layers3, ListTree } from 'lucide-react';
import { Link } from 'react-router-dom';
import { topicIndex } from '../data/topic-index';
import type { TopicIndexEntry } from '../data/topic-index';

type CourseGroupDefinition = {
  id: string;
  title: string;
  stage: TopicIndexEntry['stage'];
  subject?: TopicIndexEntry['subject'];
};

type ChapterGroup = { title: string; topics: TopicIndexEntry[] };
type CourseGroup = CourseGroupDefinition & { topics: TopicIndexEntry[]; chapters: ChapterGroup[] };

const groupDefinitions: CourseGroupDefinition[] = [
  { id: 'primary-math', title: '小学数学', stage: 'primary', subject: 'math' },
  { id: 'junior-math', title: '初中数学', stage: 'junior', subject: 'math' },
  { id: 'junior-physics', title: '初中物理', stage: 'junior', subject: 'physics' },
  { id: 'senior-math', title: '高中数学', stage: 'senior', subject: 'math' },
  { id: 'senior-physics', title: '高中物理', stage: 'senior', subject: 'physics' },
  { id: 'engineering-demos', title: '工程演示', stage: 'demo' },
];

function getChapterGroup(topic: TopicIndexEntry) {
  return topic.chapter.split(/\s*·\s*/).filter(Boolean).join(' · ') || '其他知识点';
}

function updateOpenIds(current: string[], id: string, shouldOpen: boolean) {
  if (shouldOpen) return current.includes(id) ? current : [...current, id];
  return current.filter((currentId) => currentId !== id);
}

const courseGroups: CourseGroup[] = groupDefinitions.map((definition) => {
  const groupTopics = topicIndex.filter((topic) => topic.stage === definition.stage
    && (definition.subject === undefined || topic.subject === definition.subject));
  const chapters = new Map<string, TopicIndexEntry[]>();
  groupTopics.forEach((topic) => {
    const chapter = getChapterGroup(topic);
    chapters.set(chapter, [...(chapters.get(chapter) ?? []), topic]);
  });

  return {
    ...definition,
    topics: groupTopics,
    chapters: Array.from(chapters, ([title, chapterTopics]) => ({ title, topics: chapterTopics })),
  };
}).filter((group) => group.topics.length > 0);

export function CourseNavigation() {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const [openCourses, setOpenCourses] = useState<string[]>([]);
  const [openChapters, setOpenChapters] = useState<string[]>([]);
  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
  };

  useEffect(() => {
    const closeWhenOutside = (event: PointerEvent) => {
      const menu = menuRef.current;
      if (menu && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    };
    document.addEventListener('pointerdown', closeWhenOutside);
    return () => document.removeEventListener('pointerdown', closeWhenOutside);
  }, []);

  return (
    <details
      className="course-catalog-menu"
      ref={menuRef}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !menuRef.current?.open) return;
        event.preventDefault();
        event.stopPropagation();
        closeMenu();
        menuRef.current?.querySelector<HTMLElement>('.course-catalog-trigger')?.focus();
      }}
    >
      <summary className="course-catalog-trigger" aria-controls="course-catalog-panel">
        <ListTree size={15} aria-hidden="true" />
        <span>课程目录</span>
        <ChevronDown size={14} className="course-catalog-chevron" aria-hidden="true" />
      </summary>
      <div className="course-catalog-panel" id="course-catalog-panel">
        <div className="course-catalog-heading">
          <span className="course-catalog-heading-icon"><Layers3 size={17} aria-hidden="true" /></span>
          <div><strong>按层级浏览课程</strong><p>学段与学科 <ChevronRight size={11} aria-hidden="true" /> 课程主题 <ChevronRight size={11} aria-hidden="true" /> 知识点</p></div>
          <span className="course-catalog-total">{topicIndex.length} 项</span>
        </div>
        <div className="course-catalog-groups">
          {courseGroups.map((group) => (
            <details className="course-catalog-stage" key={group.id}>
              <summary onClick={(event) => {
                const isOpen = event.currentTarget.parentElement?.hasAttribute('open') ?? false;
                setOpenCourses((current) => updateOpenIds(current, group.id, !isOpen));
                if (isOpen) setOpenChapters((current) => current.filter((id) => !id.startsWith(`${group.id}:`)));
              }}>
                <span className="course-catalog-stage-icon"><GraduationCap size={16} aria-hidden="true" /></span>
                <span className="course-catalog-stage-title">{group.title}</span>
                <span className="course-catalog-count">{group.topics.length} 项</span>
                <ChevronDown size={14} className="course-catalog-chevron" aria-hidden="true" />
              </summary>
              {openCourses.includes(group.id) && (
                <div className="course-catalog-chapters">
                  {group.chapters.map((chapter) => {
                    const chapterId = `${group.id}:${chapter.title}`;
                    return (
                      <details className="course-catalog-chapter" key={chapterId}>
                        <summary onClick={(event) => {
                          const isOpen = event.currentTarget.parentElement?.hasAttribute('open') ?? false;
                          setOpenChapters((current) => updateOpenIds(current, chapterId, !isOpen));
                        }}>
                          <span>{chapter.title}</span>
                          <span className="course-catalog-count">{chapter.topics.length}</span>
                          <ChevronDown size={12} className="course-catalog-chevron" aria-hidden="true" />
                        </summary>
                        {openChapters.includes(chapterId) && (
                          <ul>
                            {chapter.topics.map((topic) => (
                              <li key={topic.id}>
                                <Link to={`/topic/${topic.id}`} onClick={closeMenu}>
                                  <span>{topic.title}</span>
                                  <ChevronRight size={13} aria-hidden="true" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </details>
                    );
                  })}
                </div>
              )}
            </details>
          ))}
        </div>
        <p className="course-catalog-footnote">章节名称依据现有课程记录整理；年级与教材编排仍以各主题说明为准。</p>
      </div>
    </details>
  );
}
