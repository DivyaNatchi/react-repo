import PptIcon from '../../assets/images/ppt-icon.svg';
import './training.scss';

const rows = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  name: 'Implicit Knowledge',
  subject: 'Effective Fault Management Metrics and how to achieve them',
  trainer: 'Manish Khanijo',
  date: '9/13/2026',
}));

export default function TrainingPage() {
  return (
    <div className="training-card">

      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
        <div className="d-flex align-items-center flex-wrap gap-1">
          <button type="button" className="btn-new fw-semibold rounded-3 d-inline-flex align-items-center gap-2">
            <span className="toolbar-icon toolbar-icon--plus" aria-hidden="true"></span>
            New
            <span className="toolbar-icon toolbar-icon--arrow-down" aria-hidden="true"></span>
          </button>
          <button type="button" className="toolbar-action rounded-3 d-inline-flex align-items-center gap-2">
            <span className="toolbar-icon toolbar-icon--upload" aria-hidden="true"></span>
            Upload
            <span className="toolbar-icon toolbar-icon--arrow-down" aria-hidden="true"></span>
          </button>
          <button type="button" className="toolbar-action rounded-3 d-inline-flex align-items-center gap-2">
            <span className="toolbar-icon toolbar-icon--edit" aria-hidden="true"></span>
            Edit in grid view
          </button>
          <button type="button" className="toolbar-action rounded-3 d-inline-flex align-items-center gap-2">
            <span className="toolbar-icon toolbar-icon--export" aria-hidden="true"></span>
            Export to Excel
          </button>
          <button type="button" className="toolbar-action rounded-3 d-inline-flex align-items-center gap-2">
            <span className="toolbar-icon toolbar-icon--sync" aria-hidden="true"></span>
            Sync
          </button>
        </div>
        <button type="button" className="toolbar-action rounded-3 d-inline-flex align-items-center gap-2">
          <span className="toolbar-icon toolbar-icon--doc" aria-hidden="true"></span>
          All Documents
          <span className="toolbar-icon toolbar-icon--arrow-down" aria-hidden="true"></span>
        </button>
      </div>

      <hr className="training-divider" />

      <div className="table-scroll">
        <table className="training-table w-100">
        <thead>
          <tr>
            <th className="fw-normal"><div className="col-header d-inline-flex align-items-center gap-2"><span aria-hidden="true">+</span>Name<span className="toolbar-icon toolbar-icon--arrow-down" aria-hidden="true"></span></div></th>
            <th className="fw-normal"><div className="col-header d-inline-flex align-items-center gap-2"><span aria-hidden="true">+</span>Subject<span className="toolbar-icon toolbar-icon--arrow-down" aria-hidden="true"></span></div></th>
            <th className="fw-normal"><div className="col-header d-inline-flex align-items-center gap-2"><span aria-hidden="true">+</span>Trainer<span className="toolbar-icon toolbar-icon--arrow-down" aria-hidden="true"></span></div></th>
            <th className="fw-normal"><div className="col-header d-inline-flex align-items-center gap-2"><span aria-hidden="true">+</span>Date<span className="toolbar-icon toolbar-icon--arrow-down" aria-hidden="true"></span></div></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td className="fw-semibold">
                <div className="d-flex align-items-center gap-3">
                  <img className="file-type-icon flex-shrink-0" src={PptIcon} alt="" aria-hidden="true" />
                  {row.name}
                </div>
              </td>
              <td className="fw-semibold">{row.subject}</td>
              <td><span className="trainer-pill fw-semibold rounded-pill">{row.trainer}</span></td>
              <td className="fw-semibold">{row.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>

    </div>
  );
}
