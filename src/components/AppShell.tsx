import { useEffect, type ReactNode } from 'react';
import { BookOpen, Moon, Sun } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { CourseNavigation } from './CourseNavigation';
import { useUIStore } from '../stores/uiStore';

export function AppShell({ children }: { children: ReactNode }) {
  const theme = useUIStore((state) => state.theme);
  const toggleTheme = useUIStore((state) => state.toggleTheme);
  const location = useLocation();
  const currentTopicId = location.pathname.match(/^\/topic\/([a-z0-9-]+)$/)?.[1];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

    return (
      <div className="app-shell">
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
      >
        跳到主要内容
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand" aria-label="MathPhysics 3D 首页">
            <span className="brand-mark"><BookOpen size={21} strokeWidth={1.8} /></span>
            <span className="brand-text"><strong>MathPhysics <i>3D</i></strong><small>公式可视化百科</small></span>
          </Link>
          <nav className="main-nav" aria-label="主导航">
            <Link to="/" className={location.pathname === '/' ? 'nav-link is-current' : 'nav-link'}>知识库</Link>
            {location.pathname === '/' ? <a href="#senior-physics-catalog" className="nav-link nav-link--secondary">高中物理</a> : <Link to="/#senior-physics-catalog" className="nav-link nav-link--secondary">高中物理</Link>}
            <CourseNavigation currentTopicId={currentTopicId} />
            <span className="nav-stage">课程与体验持续完善</span>
          </nav>
          <div className="header-actions">
            <button className="theme-button" type="button" onClick={toggleTheme} aria-label={theme === 'dark' ? '切换到浅色主题' : '切换到深色主题'}>
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
              <span>{theme === 'dark' ? '浅色' : '深色'}</span>
            </button>
          </div>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div><strong>MathPhysics 3D</strong><span>用可视化把公式变成直觉。</span></div>
          <p>课程持续完善 · 已有知识内容仍待学科审核</p>
        </div>
      </footer>
    </div>
  );
}
