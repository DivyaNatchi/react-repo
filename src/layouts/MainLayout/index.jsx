import { useState } from 'react';
import './main-layout.scss';
import Header from '../Header';
import AsideNav from '../AsideNav';
import quoteIcon from '../../assets/images/quote-up-square-icon.svg';

export default function MainLayout({ activePage, onNavigate, children, rightSidebar }) {
  const [navOpen, setNavOpen] = useState(false);

  function handleNavigate(id) {
    onNavigate(id);
    setNavOpen(false);
  }

  return (
    <div className="app-root">
      {/* <Header navOpen={navOpen} onMenuToggle={() => setNavOpen(o => !o)} /> */}

      <section className="banner">
        <div className="banner-inner d-flex flex-wrap align-items-center gap-2 gap-lg-3">

          <div className="d-flex align-items-center gap-2 w-100 w-lg-auto flex-shrink-0">
            <button
              className="hamburger flex-shrink-0"
              onClick={() => setNavOpen(o => !o)}
              aria-label="Toggle navigation"
              aria-expanded={navOpen}
              aria-controls="aside-nav"
            >
              <span />
              <span />
              <span />
            </button>
            <img src={quoteIcon} alt="" aria-hidden="true" />
            <span className="section-label">From the words of the CEO</span>
          </div>

          <blockquote className="quote-card flex-grow-1 mb-0">
            <p className="text-black mb-0">
              "The compliance rate has never been higher. Our team is proud to be part of this modern
              effort that better serves the citizens."
            </p>
          </blockquote>

        </div>
      </section>

      <div className="site-body">
        <AsideNav activePage={activePage} onNavigate={handleNavigate} isOpen={navOpen} onClose={() => setNavOpen(false)} />

        {navOpen && (
          <div
            className="nav-backdrop"
            onClick={() => setNavOpen(false)}
            aria-hidden="true"
          />
        )}

        <div className="page-scroll">
          <div className="content-columns d-flex flex-column flex-xl-row">
            <main className="main-content" id="main-content">
              {children}
            </main>
            {rightSidebar && (
              <aside className="sidebar-end" aria-label="Sidebar widgets">
                {rightSidebar}
              </aside>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
