import CloseIcon from '../../assets/images/close-icon.svg';
import './report-issue.scss';

export default function ReportIssueSection() {
  return (
    <>
      <section className="report-issue section-card d-flex flex-column align-items-center text-center" aria-labelledby="report-title">
        <div className="d-flex flex-column align-items-center gap-2 w-100 mb-4">
          <h3 className="report-title fw-medium mb-0" id="report-title">Report a problem</h3>
          <p className="report-desc mb-0">
            If you encounter an issue while using the system, please contact us.
          </p>
        </div>
        <button type="button" className="contact-btn fw-bold" data-bs-toggle="modal" data-bs-target="#reportIssueModal">
          Contact us
        </button>
      </section>

      <div className="modal fade" id="reportIssueModal" tabIndex="-1" aria-labelledby="reportIssueModalLabel" aria-modal="true" role="dialog">
        <div className="modal-dialog modal-dialog-centered report-issue-dialog">
          <div className="modal-content report-issue-modal position-relative">
            <button type="button" className="report-modal-close" data-bs-dismiss="modal" aria-label="Close">
              <img src={CloseIcon} alt="" />
            </button>
            <div className="d-flex flex-column align-items-center text-center gap-2 mb-4">
              <h2 className="report-modal-title fw-bold mb-0 text-dark" id="reportIssueModalLabel">Report a Problem</h2>
              <p className="report-modal-desc mb-0">Please Describe the issue you are facing</p>
            </div>
            <textarea className="report-textarea w-100 mb-4" rows="6" placeholder="Write your issue here...."></textarea>
            <div className="d-flex justify-content-center">
              <button type="button" className="submit-btn fw-bold">Submit Issue</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
