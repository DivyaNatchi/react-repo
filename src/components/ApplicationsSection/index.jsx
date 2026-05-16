import './applications.scss';
import TawasolIcon from '../../assets/images/Tawasol-icon.svg';
import ErpIcon     from '../../assets/images/erp-icon-2.svg';
import EssIcon     from '../../assets/images/ess-icon-3.svg';

const apps = [
  { id: 1, name: 'Tawasol',          icon: TawasolIcon },
  { id: 2, name: 'The Dynamics ERP', icon: ErpIcon     },
  { id: 3, name: 'ESS',              icon: EssIcon     },
];

export default function ApplicationsSection() {
  return (
    <section className="applications-section section-card" aria-labelledby="apps-title">
      <h3 className="fw-semibold mb-3" id="apps-title">Applications</h3>
      <div className="apps-row d-flex">
        {apps.map((app) => (
          <button key={app.id} type="button" className="app-tile d-flex flex-column align-items-center justify-content-center flex-fill">
            <img src={app.icon} alt="" aria-hidden="true" className="app-tile-icon mb-2" />
            <span className="app-tile-name fw-medium text-center">{app.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
