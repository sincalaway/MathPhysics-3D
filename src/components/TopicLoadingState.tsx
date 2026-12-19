type TopicLoadingStateProps = {
  failed?: boolean;
  onRetry?: () => void;
};

export function TopicLoadingState({ failed = false, onRetry }: TopicLoadingStateProps) {
  if (failed) {
    return (
      <div className="topic-loading topic-loading--error page-width" role="alert">
        <div className="topic-loading-message">
          <strong>知识详情暂时无法加载</strong>
          <span>请检查网络后重试；课程内容和动画不会在失败时被替换。</span>
          <button type="button" className="topic-loading-retry" onClick={onRetry}>重试</button>
        </div>
      </div>
    );
  }

  return (
    <div className="topic-loading page-width" role="status" aria-live="polite">
      <span className="sr-only">正在加载知识详情…</span>
      <div className="topic-loading-title" aria-hidden="true">
        <span className="topic-loading-line topic-loading-line--eyebrow" />
        <span className="topic-loading-line topic-loading-line--title" />
        <span className="topic-loading-line topic-loading-line--summary" />
      </div>
      <div className="topic-loading-layout" aria-hidden="true">
        <div className="topic-loading-main">
          <div className="topic-loading-block topic-loading-block--animation" />
          <div className="topic-loading-block topic-loading-block--detail" />
        </div>
        <div className="topic-loading-side">
          <div className="topic-loading-block topic-loading-block--formula" />
          <div className="topic-loading-block topic-loading-block--variables" />
        </div>
      </div>
    </div>
  );
}
