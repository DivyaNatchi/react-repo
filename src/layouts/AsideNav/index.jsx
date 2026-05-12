import './aside-nav.scss';
import categoryIcon      from '../../assets/images/category-icon.svg';
import peopleIcon        from '../../assets/images/people-icon.svg';
import noteFavoriteIcon  from '../../assets/images/note-favorite-icon.svg';
import alertIcon         from '../../assets/images/alert-icon.svg';
import docIcon           from '../../assets/images/doc-icon.svg';
import meetingIcon       from '../../assets/images/meeting-icon.svg';

const navItems = [
  { id: 'home',      label: 'ESS redirect button',   icon: categoryIcon },
  { id: 'directory', label: 'Employee Directory',     icon: peopleIcon },
  { id: 'training',  label: 'Training & Development', icon: noteFavoriteIcon },
  { id: 'discounts', label: 'Discounts & Offers',     icon: alertIcon },
  { id: 'documents', label: 'Employee Documents',     icon: docIcon },
  { id: 'meetings',  label: 'Meeting Room Booking',   icon: meetingIcon },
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
            className="nav-icon flex-shrink-0"
            style={{ maskImage: `url(${item.icon})`, WebkitMaskImage: `url(${item.icon})` }}
            aria-hidden="true"
          />
          {item.label}
        </button>
      ))}
    </nav>
  );
}
