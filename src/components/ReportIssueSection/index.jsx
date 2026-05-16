import './report-issue.scss';

export default function ReportIssueSection() {
  return (
    <section className="report-issue section-card d-flex flex-column align-items-center text-center" aria-labelledby="report-title">
      <div className="d-flex flex-column align-items-center gap-2 w-100 mb-4">
        <h3 className="report-title fw-medium mb-0" id="report-title">Report a problem</h3>
        <p className="report-desc mb-0">
          If you encounter an issue while using the system, please contact us.
        </p>
      </div>
      <button type="button" className="contact-btn fw-bold">Contact us</button>
    </section>
  );
}
