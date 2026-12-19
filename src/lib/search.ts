import type { Topic } from '../types/topic';

const normalize = (value: string): string => value.toLocaleLowerCase().replace(/[\s\\{}$]/g, '');

type SearchableTopic = Pick<Topic, 'title' | 'chapter' | 'grade' | 'summary' | 'formulaLatex' | 'subject'>
  & Partial<Pick<Topic, 'textbookVersions' | 'variables' | 'curriculumTags'>>
  & { searchText?: string };

export function searchTopics<T extends SearchableTopic>(topics: T[], query: string): T[] {
  const normalizedQuery = normalize(query.trim());
  if (!normalizedQuery) return topics;

  const terms = normalizedQuery.split(/[，,、;；]+/).filter(Boolean);
  return topics.filter((topic) => {
    const searchable = normalize(topic.searchText ?? [
      topic.title,
      topic.chapter,
      topic.grade,
      topic.summary,
      topic.formulaLatex,
      topic.subject,
      ...(topic.textbookVersions ?? []),
      ...(topic.variables ?? []).flatMap(({ symbol, name }) => [symbol, name]),
      ...(topic.curriculumTags ?? []),
    ].join(' '));
    return terms.some((term) => searchable.includes(term));
  });
}
