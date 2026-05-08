import './styles.scss';

const navItems = [
  { id: 'home',      label: 'ESS redirect button',   icon: '⊞' },
  { id: 'directory', label: 'Employee Directory',     icon: '👥' },
  { id: 'training',  label: 'Training & Development', icon: '💼' },
  { id: 'discounts', label: 'Discounts & Offers',     icon: '🏷️' },
  { id: 'documents', label: 'Employee Documents',     icon: '📋' },
  { id: 'meetings',  label: 'Meeting Room Booking',   icon: '📅' },
];

export default function AsideNav({ activePage, onNavigate }) {
  return (
    <nav className="aside-nav p-3" aria-label="Main navigation">
      <div className="text-uppercase fw-bold mb-2 px-2" style={{ fontSize: '0.7rem', letterSpacing: '0.08em', color: '#2563EB' }}>
        Menu
      </div>
      {navItems.map((item) => (
        <button
          key={item.id}
          className={`nav-item d-flex align-items-center gap-2 px-3 py-2 mb-1${activePage === item.id ? ' active' : ''}`}
          onClick={() => onNavigate(item.id)}
          aria-current={activePage === item.id ? 'page' : undefined}
        >
          <span className="nav-icon d-flex align-items-center justify-content-center flex-shrink-0" aria-hidden="true">
            {item.icon}
          </span>
          {item.label}
        </button>
      ))}
    </nav>
  );
}
