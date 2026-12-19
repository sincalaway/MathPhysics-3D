import type { Topic } from '../types/topic';
import { topicIndex as generatedTopicIndex } from './topic-index.generated';

export type TopicIndexEntry = Pick<
  Topic,
  | 'id'
  | 'title'
  | 'subject'
  | 'stage'
  | 'grade'
  | 'chapter'
  | 'formulaLatex'
  | 'summary'
  | 'animationType'
> & { searchText: string };

/** Keep the index's search vocabulary equivalent to the full topic records. */
export function createTopicIndexEntry(topic: Topic): TopicIndexEntry {
  return {
    id: topic.id,
    title: topic.title,
    subject: topic.subject,
    stage: topic.stage,
    grade: topic.grade,
    chapter: topic.chapter,
    formulaLatex: topic.formulaLatex,
    summary: topic.summary,
    animationType: topic.animationType,
    searchText: [
      topic.title,
      topic.chapter,
      topic.grade,
      topic.summary,
      topic.formulaLatex,
      topic.subject,
      ...topic.textbookVersions,
      ...topic.variables.flatMap(({ symbol, name }) => [symbol, name]),
      ...topic.curriculumTags,
    ].join(' '),
  };
}

export const topicIndex: TopicIndexEntry[] = generatedTopicIndex;
