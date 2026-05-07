import ReportsList from '../components/ReportsList.jsx';

export default function ReportsPage() {
  return (
    <section className="page-section">
      <h2>Reports</h2>
      <p>
        Add dashboard, report, or list components here while keeping each page
        isolated under the pages directory.
      </p>
      <ReportsList />
    </section>
  );
}
