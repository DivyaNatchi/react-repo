import './applications.scss';

const apps = [
  { id: 1, name: 'Tawasol',          icon: '🌐' },
  { id: 2, name: 'The Dynamics ERP', icon: '⚙️' },
  { id: 3, name: 'ESS',              icon: '⊞' },
];

export default function ApplicationsSection() {
  return (
    <section className="applications-section p-3" aria-labelledby="apps-title">
      <h3 className="fw-semibold mb-2" id="apps-title">Applications</h3>
      <div className="row g-1">
        {apps.map((app) => (
          <div key={app.id} className="col-4">
            <button className="app-icon-card d-flex flex-column align-items-center gap-1 p-2 w-100" type="button">
              <div className="app-icon d-flex align-items-center justify-content-center" aria-hidden="true">{app.icon}</div>
              <span className="app-name text-center">{app.name}</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
