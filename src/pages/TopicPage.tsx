import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Check, CircleHelp, ExternalLink } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AnimationController } from '../components/AnimationController';
import { FormulaView } from '../components/FormulaView';
import { InlineMathSymbol } from '../components/InlineMathSymbol';
import { PracticeCard } from '../components/PracticeCard';
import { TopicLoadingState } from '../components/TopicLoadingState';
import type { Topic } from '../types/topic';
import { loadTopic } from '../data/topic-loader';
import { topicIndex } from '../data/topic-index';
import { useLearningStore } from '../stores/learningStore';

export function TopicPage() {
  const { topicId } = useParams();
  const [loadedTopic, setLoadedTopic] = useState<{ id: string; topic: Topic } | null>(null);
  const [failedTopicId, setFailedTopicId] = useState<string | null>(null);
  const favoriteTopicIds = useLearningStore((state) => state.favoriteTopicIds);
  const completedTopicIds = useLearningStore((state) => state.completedTopicIds);
  const toggleFavorite = useLearningStore((state) => state.toggleFavorite);
  const toggleCompleted = useLearningStore((state) => state.toggleCompleted);
  const topicEntry = topicId ? topicIndex.find((entry) => entry.id === topicId) : undefined;
  useEffect(() => {
    if (!topicId || !topicEntry) return undefined;
    let active = true;
    setLoadedTopic(null);
    setFailedTopicId(null);
    loadTopic(topicEntry).then((topic) => {
      if (!active) return;
      if (topic) setLoadedTopic({ id: topicId, topic });
      else setFailedTopicId(topicId);
    }).catch(() => {
      if (active) setFailedTopicId(topicId);
    });
    return () => { active = false; };
  }, [topicId, topicEntry]);
  const topic = loadedTopic && loadedTopic.id === topicId ? loadedTopic.topic : undefined;
  if (!topicEntry) return <Navigate to="/not-found" replace />;
  if (!topic) {
    return <TopicLoadingState
      failed={failedTopicId === topicId}
      onRetry={() => window.location.reload()}
    />;
  }
  const isFavorite = favoriteTopicIds.includes(topic.id);
  const isCompleted = completedTopicIds.includes(topic.id);
  const related = topic.relatedTopics.map((id) => topicIndex.find((entry) => entry.id === id)).filter((item) => item !== undefined);
  const stageLabel = topic.stage === 'primary' ? '小学数学 · 阶段二' : topic.stage === 'junior' ? topic.subject === 'physics' ? '初中物理 · 阶段五' : '初中数学 · 阶段三' : topic.stage === 'senior' ? topic.subject === 'physics' ? '高中物理 · 阶段六' : '高中数学 · 阶段四' : '阶段一 · 工程演示';
  const footerLabel = topic.stage === 'primary' ? '小学数学首批内容' : topic.stage === 'junior' ? topic.subject === 'physics' ? '初中物理首批内容' : '初中数学首批内容' : topic.stage === 'senior' ? topic.subject === 'physics' ? '高中物理首批内容' : '高中数学首批内容' : '阶段一工程演示';

  return (
    <div className="topic-page page-width">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> 返回知识库</Link>
      <div className="topic-title-row">
        <div>
          <div className="breadcrumb">{stageLabel} <span>/</span> {topic.grade} <span>/</span> {topic.chapter}</div>
          <h1>{topic.title}</h1>
          <p>{topic.summary}</p>
        </div>
        <span className="draft-badge draft-badge--large"><CircleHelp size={14} /> 草稿 · 尚未学科审核</span>
      </div>
      <div className="topic-learning-actions" role="group" aria-label="本知识点学习记录">
        <button type="button" className="learning-action" aria-label={isFavorite ? '取消收藏此知识点' : '收藏此知识点'} aria-pressed={isFavorite} onClick={() => toggleFavorite(topic.id)}><Bookmark size={16} aria-hidden="true" />{isFavorite ? '已收藏' : '收藏'}</button>
        <button type="button" className="learning-action" aria-label={isCompleted ? '取消已学完标记' : '标记为已学完'} aria-pressed={isCompleted} onClick={() => toggleCompleted(topic.id)}><Check size={16} aria-hidden="true" />{isCompleted ? '已学完' : '标记为已学完'}</button>
      </div>

      <div className="topic-layout">
        <div className="topic-main-column">
          <AnimationController key={topic.id} topic={topic} />
          <section className="detail-card derivation-card">
            <div className="detail-heading"><span className="detail-number">01</span><div><h2>推导思路</h2><p>分步理解公式如何建立</p></div></div>
            <ol className="derivation-list">{topic.derivation.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><p>{step}</p></li>)}</ol>
          </section>
          <section className="detail-card example-card">
            <div className="detail-heading"><span className="detail-number detail-number--violet">02</span><div><h2>快速检验</h2><p>用一个数值例子复算关系</p></div></div>
            {topic.examples.map((example) => <div className="example-content" key={example.prompt}><strong>{example.prompt}</strong><div className="example-answer"><Check size={16} /><span>{example.answer}</span></div><p>{example.explanation}</p></div>)}
          </section>
          <PracticeCard exercises={topic.exercises} />
        </div>

        <aside className="topic-side-column">
          <section className={`detail-card formula-card${topic.id === 'primary-percent-change' ? ' formula-card--percent-change' : ''}${topic.id === 'primary-decimal-addition' ? ' formula-card--decimal-addition' : ''}${topic.id === 'primary-decimal-subtraction' ? ' formula-card--decimal-subtraction' : ''}${topic.id === 'primary-decimal-times-integer' ? ' formula-card--decimal-integer-multiplication' : ''}${topic.id === 'senior-momentum-conservation-inelastic-collision' ? ' formula-card--senior-momentum' : ''}`} role={topic.id === 'senior-momentum-conservation-inelastic-collision' ? 'group' : undefined} aria-label={topic.id === 'senior-momentum-conservation-inelastic-collision' ? '一维完全非弹性碰撞核心公式' : undefined}>
            <div className="side-card-heading"><span className="eyebrow">CORE FORMULA</span><span className="formula-type">{topic.difficulty}</span></div>
            <FormulaView formula={topic.formulaLatex} />
            <p className="formula-summary">{topic.summary}</p>
            <div className="formula-meta"><span>知识点 ID</span><code>{topic.id}</code></div>
          </section>
          <section className="detail-card variables-card">
            <div className="side-card-heading"><div><span className="eyebrow">VARIABLES</span><h2>符号说明</h2></div></div>
            <dl className="variable-list">{topic.variables.map((variable) => (
              <div className="variable-row" key={variable.symbol}>
                <dt>{variable.symbol === '\\bar{x}' ? <InlineMathSymbol formula={variable.symbol} label="x 上横线" /> : variable.symbol}</dt>
                <dd><strong>{variable.name}</strong><span>{variable.unit}</span></dd>
              </div>
            ))}</dl>
          </section>
          <section className="detail-card conditions-card">
            <div className="side-card-heading"><div><span className="eyebrow">MODEL NOTES</span><h2>适用条件</h2></div></div>
            <ul className="conditions-list">{topic.conditions.map((condition) => <li key={condition}><span />{condition}</li>)}</ul>
            {topic.textbookVersions.length > 0 && <p className="curriculum-note" data-testid="topic-curriculum-note"><strong>教材版本说明：</strong>{topic.textbookVersions.join('；')}</p>}
            <div className="review-reminder"><CircleHelp size={15} /><span>示例内容为草稿，需结合教材版本和可靠来源进行人工审核。</span></div>
          </section>
          {related.length > 0 && <section className="related-card"><span className="eyebrow">KEEP EXPLORING</span><h2>继续探索</h2>{related.map((item) => <Link key={item.id} to={`/topic/${item.id}`} className="related-link"><span>{item.title}<small>{item.stage === 'primary' ? '小学数学' : item.stage === 'junior' ? item.subject === 'physics' ? '初中物理' : '初中数学' : item.stage === 'senior' ? item.subject === 'physics' ? '高中物理' : '高中数学' : item.subject === 'math' ? '数学工程演示' : '物理工程演示'}</small></span><ArrowRight size={16} /></Link>)}</section>}
          {topic.sources.length > 0 && <section className="detail-card source-card"><span className="eyebrow">SOURCES</span>{topic.sources.map((source) => <a href={source.url} key={source.label} target="_blank" rel="noreferrer">{source.label}<ExternalLink size={13} /></a>)}</section>}
        </aside>
      </div>
      <div className="topic-next-link"><span>当前知识点：{footerLabel}</span><Link to="/">回到全部知识点 <ArrowRight size={15} /></Link></div>
      <span className="sr-only">当前目录共 {topicIndex.length} 条演示知识点</span>
    </div>
  );
}
