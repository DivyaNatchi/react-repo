import './header.scss';

export default function Header({ navOpen, onMenuToggle }) {
  return (
    <header className="site-header d-flex align-items-center px-4 gap-3">

      <button
        className="hamburger"
        onClick={onMenuToggle}
        aria-label="Toggle navigation"
        aria-expanded={navOpen}
        aria-controls="aside-nav"
      >
        <span />
        <span />
        <span />
      </button>

      <div className="d-flex align-items-center gap-2 flex-shrink-0" style={{ minWidth: 160 }}>
        <div className="logo-flag" aria-hidden="true">
          <span className="flag-bar bar-1" />
          <span className="flag-bar bar-2" />
          <span className="flag-bar bar-3" />
          <span className="flag-bar bar-4" />
        </div>
        <div>
          <div className="fw-bold text-primary-emphasis" style={{ fontSize: '1.3rem', lineHeight: 1 }}>QFZ</div>
          <div className="text-muted" style={{ fontSize: '0.55rem', lineHeight: 1.3 }}>Qatar Free Zones Authority</div>
        </div>
      </div>

      <div className="search-wrap flex-grow-1 mx-auto" style={{ maxWidth: 540 }}>
        <span className="search-icon text-muted">🔍</span>
        <input className="w-100" type="search" placeholder="Search" aria-label="Search" />
      </div>

      <div className="d-flex align-items-center gap-1 ms-auto">
        <button className="action-btn d-flex align-items-center justify-content-center text-muted" aria-label="Announcements">
          📢
        </button>
        <button className="action-btn d-flex align-items-center justify-content-center text-muted" aria-label="Notifications">
          🔔
          <span className="action-badge d-flex align-items-center justify-content-center text-white">8</span>
        </button>
        <button className="action-btn d-flex align-items-center justify-content-center text-muted" aria-label="User profile">
          👤
        </button>
      </div>
    </header>
  );
}
