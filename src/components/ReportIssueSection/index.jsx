import './report-issue.scss';

export default function ReportIssueSection() {
  return (
    <section className="report-issue p-3" aria-labelledby="report-title">
      <h3 className="fw-semibold mb-1" id="report-title">Report a problem</h3>
      <p className="text-muted mb-3" style={{ fontSize: '0.75rem', lineHeight: 1.5 }}>
        If you encounter an issue while using the system, please contact us.
      </p>
      <button className="contact-btn w-100 py-2" type="button">Contact us</button>
    </section>
  );
}
