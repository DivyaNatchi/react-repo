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
    <div className="training-page">
      <div className="training-toolbar">
        <button className="toolbar-btn btn-primary-action" type="button">＋ New ▾</button>
        <button className="toolbar-btn" type="button">⬆ Upload ▾</button>
        <button className="toolbar-btn" type="button">▤ Edit in grid view</button>
        <button className="toolbar-btn" type="button">⬇ Export to Excel</button>
        <button className="toolbar-btn" type="button">⟳ Sync</button>
        <div className="toolbar-spacer" />
        <button className="toolbar-btn" type="button">📁 All Documents ▾</button>
      </div>

      <table className="training-table">
        <thead>
          <tr>
            <th><div className="col-header">＋ Name ▾</div></th>
            <th><div className="col-header">＋ Subject ▾</div></th>
            <th><div className="col-header">＋ Trainer ▾</div></th>
            <th><div className="col-header">＋ Date ▾</div></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>
                <div className="file-name-cell">
                  <span className="file-icon">📊</span>
                  {row.name}
                </div>
              </td>
              <td>{row.subject}</td>
              <td><span className="trainer-badge">{row.trainer}</span></td>
              <td>{row.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
