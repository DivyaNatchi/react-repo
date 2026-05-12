import './reports-list.scss';

const reports = [
  { name: 'Site readiness', status: 'Ready' },
  { name: 'Pipeline build', status: 'Configured' },
  { name: 'SharePoint deploy', status: 'Existing flow' }
];

export default function ReportsList() {
  return (
    <div className="simple-list">
      {reports.map((report) => (
        <div className="list-row" key={report.name}>
          <span>{report.name}</span>
          <strong>{report.status}</strong>
        </div>
      ))}
    </div>
  );
}
