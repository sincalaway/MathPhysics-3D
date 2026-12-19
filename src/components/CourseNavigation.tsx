import { useEffect, useLayoutEffect, useRef, useState } from 'react';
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

function getCurrentPath(currentTopicId: string | undefined) {
  const currentTopic = currentTopicId ? topicIndex.find((topic) => topic.id === currentTopicId) : undefined;
  if (!currentTopic) return undefined;
  const group = courseGroups.find((candidate) => candidate.topics.some((topic) => topic.id === currentTopic.id));
  return group ? { groupId: group.id, chapterId: `${group.id}:${getChapterGroup(currentTopic)}` } : undefined;
}

export function CourseNavigation({ currentTopicId }: { currentTopicId?: string }) {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const currentLinkRef = useRef<HTMLAnchorElement>(null);
  const pendingPositionRef = useRef(false);
  const previousTopicIdRef = useRef(currentTopicId);
  const [openCourses, setOpenCourses] = useState<string[]>([]);
  const [openChapters, setOpenChapters] = useState<string[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const currentPath = getCurrentPath(currentTopicId);
  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
  };

  const closeMenuAndRestoreFocus = () => {
    closeMenu();
    menuRef.current?.querySelector<HTMLElement>('.course-catalog-trigger')?.focus();
  };

  const restoreCurrentPath = () => {
    if (!currentPath) return;
    setOpenCourses((current) => updateOpenIds(current, currentPath.groupId, true));
    setOpenChapters((current) => updateOpenIds(current, currentPath.chapterId, true));
  };

  useEffect(() => {
    if (!currentPath) {
      setOpenCourses([]);
      setOpenChapters([]);
      return;
    }
    restoreCurrentPath();
  }, [currentPath?.chapterId, currentPath?.groupId]);

  useLayoutEffect(() => {
    const topicChanged = previousTopicIdRef.current !== currentTopicId;
    previousTopicIdRef.current = currentTopicId;
    if (menuOpen && topicChanged) pendingPositionRef.current = true;
    if (!menuOpen || !pendingPositionRef.current || !currentLinkRef.current || !panelRef.current) return;
    const panel = panelRef.current;
    const link = currentLinkRef.current;
    const panelRect = panel.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    const visibleTop = panelRect.top + panel.clientTop;
    const visibleBottom = panelRect.bottom - panel.clientTop;
    if (linkRect.top < visibleTop) panel.scrollTop += linkRect.top - visibleTop;
    else if (linkRect.bottom > visibleBottom) panel.scrollTop += linkRect.bottom - visibleBottom;
    pendingPositionRef.current = false;
  }, [menuOpen, currentTopicId, openCourses, openChapters]);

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
      onToggle={(event) => {
        if (event.target !== event.currentTarget) return;
        const isOpen = menuRef.current?.open ?? false;
        setMenuOpen(isOpen);
        if (isOpen) {
          pendingPositionRef.current = true;
          restoreCurrentPath();
        }
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !menuRef.current?.open) return;
        event.preventDefault();
        event.stopPropagation();
        closeMenu();
        menuRef.current?.querySelector<HTMLElement>('.course-catalog-trigger')?.focus();
      }}
    >
      <summary
        className="course-catalog-trigger"
        aria-controls="course-catalog-panel"
        onClick={() => {
          // The native <details> toggle has not happened yet. Only the opening
          // click should request positioning; closing must not disturb browsing.
          if (!menuRef.current?.open) {
            pendingPositionRef.current = true;
            restoreCurrentPath();
          }
        }}
      >
        <ListTree size={15} aria-hidden="true" />
        <span>课程目录</span>
        <ChevronDown size={14} className="course-catalog-chevron" aria-hidden="true" />
      </summary>
      <div className="course-catalog-panel" id="course-catalog-panel" ref={panelRef}>
        <div className="course-catalog-heading">
          <span className="course-catalog-heading-icon"><Layers3 size={17} aria-hidden="true" /></span>
          <div><strong>按层级浏览课程</strong><p>学段与学科 <ChevronRight size={11} aria-hidden="true" /> 课程主题 <ChevronRight size={11} aria-hidden="true" /> 知识点</p></div>
          <span className="course-catalog-total">{topicIndex.length} 项</span>
        </div>
        <div className="course-catalog-groups">
          {courseGroups.map((group) => {
            const isCurrentGroup = currentPath?.groupId === group.id;
            return (
              <details className={`course-catalog-stage${isCurrentGroup ? ' is-current-path' : ''}`} key={group.id} open={openCourses.includes(group.id)}>
                <summary onClick={(event) => {
                  event.preventDefault();
                  const isOpen = openCourses.includes(group.id);
                  setOpenCourses((current) => updateOpenIds(current, group.id, !isOpen));
                  if (isOpen) setOpenChapters((current) => current.filter((id) => !id.startsWith(`${group.id}:`)));
                }}>
                  <span className="course-catalog-stage-icon"><GraduationCap size={16} aria-hidden="true" /></span>
                  <span className="course-catalog-stage-title">{group.title}</span>
                  {isCurrentGroup && <span className="course-catalog-current-label">当前路径</span>}
                  <span className="course-catalog-count">{group.topics.length} 项</span>
                  <ChevronDown size={14} className="course-catalog-chevron" aria-hidden="true" />
                </summary>
                {openCourses.includes(group.id) && (
                  <div className="course-catalog-chapters">
                    {group.chapters.map((chapter) => {
                      const chapterId = `${group.id}:${chapter.title}`;
                      const isCurrentChapter = currentPath?.chapterId === chapterId;
                      return (
                        <details className={`course-catalog-chapter${isCurrentChapter ? ' is-current-path' : ''}`} key={chapterId} open={openChapters.includes(chapterId)}>
                          <summary onClick={(event) => {
                            event.preventDefault();
                            const isOpen = openChapters.includes(chapterId);
                            setOpenChapters((current) => updateOpenIds(current, chapterId, !isOpen));
                          }}>
                            <span>{chapter.title}</span>
                            {isCurrentChapter && <span className="course-catalog-current-label">当前路径</span>}
                            <span className="course-catalog-count">{chapter.topics.length}</span>
                            <ChevronDown size={12} className="course-catalog-chevron" aria-hidden="true" />
                          </summary>
                          {openChapters.includes(chapterId) && (
                            <ul>
                              {chapter.topics.map((topic) => {
                                const isCurrent = topic.id === currentTopicId;
                                return (
                                  <li key={topic.id}>
                                    <Link
                                      to={`/topic/${topic.id}`}
                                      ref={isCurrent ? currentLinkRef : undefined}
                                      className={isCurrent ? 'is-current-topic' : undefined}
                                      aria-current={isCurrent ? 'page' : undefined}
                                      onClick={closeMenuAndRestoreFocus}
                                    >
                                      <span>{topic.title}</span>
                                      {isCurrent && <span className="course-catalog-current-label">当前</span>}
                                      <ChevronRight size={13} aria-hidden="true" />
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </details>
                      );
                    })}
                  </div>
                )}
              </details>
            );
          })}
        </div>
        <p className="course-catalog-footnote">章节名称依据现有课程记录整理；年级与教材编排仍以各主题说明为准。</p>
      </div>
    </details>
  );
}
