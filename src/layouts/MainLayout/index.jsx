import './styles.scss';
import Header from '../Header';
import AsideNav from '../AsideNav';

export default function MainLayout({ activePage, onNavigate, children, rightSidebar }) {
  return (
    <div className="app-root">
      <Header />

      <div className="ceo-banner d-flex align-items-center px-4 gap-3">
        <div className="ceo-icon d-flex align-items-center justify-content-center flex-shrink-0">
          cc
        </div>
        <span className="fw-semibold text-dark" style={{ fontSize: '0.8125rem', whiteSpace: 'nowrap' }}>
          From the words of the CEO
        </span>
        <p className="mb-0 text-muted fst-italic" style={{ fontSize: '0.8125rem' }}>
          "The compliance rate has never been higher. Our team is proud to be part of this modern
          effort that better serves the citizens."
        </p>
      </div>

      <div className="site-body">
        <AsideNav activePage={activePage} onNavigate={onNavigate} />
        <main className="main-content p-4" id="main-content">
          {children}
        </main>
        {rightSidebar && (
          <aside className="right-sidebar d-flex flex-column gap-3 p-3" aria-label="Sidebar widgets">
            {rightSidebar}
          </aside>
        )}
      </div>
    </div>
  );
}
