import './links.scss';
import IssueGatePass from '../../assets/images/issue-gate-pass.svg';
import ItServiceDesk from '../../assets/images/it-service-desk.svg';
import GeneralServices from '../../assets/images/general-services.svg';
import AttendanceDashboard from '../../assets/images/attendance-dashboard.svg';

const links = [
  { label: 'IT Service Desk',              icon: ItServiceDesk,      active: true },
  { label: 'Issue Gate Pass',              icon: IssueGatePass },
  { label: 'General Services',             icon: GeneralServices },
  { label: 'Attendance Dashboard',         icon: AttendanceDashboard },
  { label: 'Investor Relation Management', icon: IssueGatePass },
  { label: 'IT Service Desk',              icon: ItServiceDesk },
  { label: 'Issue Gate Pass',              icon: IssueGatePass },
  { label: 'General Services',             icon: GeneralServices },
  { label: 'Attendance Dashboard',         icon: AttendanceDashboard },
  { label: 'Investor Relation Management', icon: IssueGatePass },
];

export default function LinksOfInterest() {
  return (
    <section className="links-of-interest-section section-card h-100" aria-labelledby="links-title">
      <h3 className="fw-bold mb-3" id="links-title">Links of interest</h3>
      <ul className="interest-items scroll-fade d-flex flex-column gap-2 list-unstyled mb-0">
        {links.map((link, i) => (
          <li key={i}>
            <a
              href="#"
              className={`link-item tile-card d-flex align-items-center gap-3 p-1 text-decoration-none${link.active ? ' bg-primary text-white' : ' bg-rose text-dark'}`}
            >
              <div className="link-icon-box d-flex align-items-center justify-content-center">
                <img src={link.icon} alt="" aria-hidden="true" />
              </div>
              <span className="fw-semibold">{link.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
