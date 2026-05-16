import './aside-nav.scss';

const navItems = [
  { id: 'home',      label: 'ESS redirect button',   iconClass: 'category'      },
  { id: 'directory', label: 'Employee Directory',     iconClass: 'people'        },
  { id: 'training',  label: 'Training & Development', iconClass: 'note-favorite' },
  { id: 'discounts', label: 'Discounts & Offers',     iconClass: 'alert'         },
  { id: 'documents', label: 'Employee Documents',     iconClass: 'doc'           },
  { id: 'meetings',  label: 'Meeting Room Booking',   iconClass: 'meeting'       },
];

export default function AsideNav({ activePage, onNavigate, isOpen, onClose }) {
  return (
    <nav
      id="aside-nav"
      className={`aside-nav${isOpen ? ' is-open' : ''}`}
      aria-label="Main navigation"
    >
      <div className="nav-header">
        <div className="nav-menu-label">Menu</div>
        <button
          className="nav-close"
          onClick={onClose}
          aria-label="Close navigation"
        >
          <span />
          <span />
        </button>
      </div>

      {navItems.map((item) => (
        <button
          key={item.id}
          className={`nav-item d-flex align-items-center gap-2${activePage === item.id ? ' active' : ''}`}
          onClick={() => onNavigate(item.id)}
          aria-current={activePage === item.id ? 'page' : undefined}
        >
          <span
            className={`nav-icon nav-icon--${item.iconClass} flex-shrink-0`}
            aria-hidden="true"
          />
          {item.label}
        </button>
      ))}
    </nav>
  );
}
