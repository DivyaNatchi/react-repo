import './styles.scss';

const links = [
  { id: 1, label: 'IT Service Desk',              icon: '⊞', featured: true },
  { id: 2, label: 'Issue Gate Pass',              icon: '🔑' },
  { id: 3, label: 'General Services',             icon: '⚙️' },
  { id: 4, label: 'Attendance Dashboard',         icon: '📊' },
  { id: 5, label: 'Investor Relation Management', icon: '📈' },
];

export default function LinksOfInterestSection() {
  return (
    <section className="links-section p-3" aria-labelledby="links-title">
      <h3 className="fw-semibold mb-3" id="links-title">Links of interest</h3>
      <div className="d-flex flex-column gap-2">
        {links.map((link) => (
          <a
            key={link.id}
            href="#"
            className={`link-item d-flex align-items-center gap-2 px-3 py-2${link.featured ? ' link-featured' : ''}`}
            onClick={(e) => e.preventDefault()}
          >
            <span className="link-icon d-flex align-items-center justify-content-center" aria-hidden="true">
              {link.icon}
            </span>
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
