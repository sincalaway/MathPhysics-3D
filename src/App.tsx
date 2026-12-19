import { lazy, Suspense } from 'react';
import { HashRouter, Link, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { TopicLoadingState } from './components/TopicLoadingState';
import { HomePage } from './pages/HomePage';
const TopicPage = lazy(() => import('./pages/TopicPage').then((module) => ({ default: module.TopicPage })));

function normalizeLegacyTopicPath() {
  if (typeof window === 'undefined' || window.location.hash) return;
  const match = window.location.pathname.match(/^(.*)\/topic\/([a-z0-9-]+)\/?$/);
  if (!match) return;
  const basePath = match[1].replace(/\/$/, '');
  window.history.replaceState(null, '', `${basePath}/#/topic/${match[2]}`);
}

function NotFoundPage() {
  return <section className="not-found page-width"><span className="eyebrow">404 · NOT FOUND</span><h1>这条知识暂时不在目录里</h1><p>小学、初中和高中数学内容正在分批建设，目前提供各学段首批交互知识点和少量工程演示；你可以返回目录继续探索。</p><Link to="/" className="hero-cta">返回知识库</Link></section>;
}

export default function App() {
  normalizeLegacyTopicPath();
  return (
    <HashRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/topic/:topicId" element={<Suspense fallback={<TopicLoadingState />}><TopicPage /></Suspense>} />
          <Route path="/not-found" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AppShell>
    </HashRouter>
  );
}
