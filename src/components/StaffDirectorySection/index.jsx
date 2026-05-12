import './staff-directory.scss';

export default function StaffDirectorySection() {
  return (
    <section className="staff-directory p-3" aria-labelledby="staff-dir-title">
      <h3 className="fw-semibold text-white mb-3" id="staff-dir-title">Staff Directory</h3>

      <div className="directory-search mb-3">
        <span className="dir-search-icon text-muted" aria-hidden="true">🔍</span>
        <input type="search" placeholder="Search" aria-label="Search staff" />
      </div>

      <div className="staff-card p-3 text-center mb-2">
        <div className="staff-avatar d-flex align-items-center justify-content-center mx-auto mb-2" aria-hidden="true">
          👤
        </div>
        <div className="fw-bold text-white" style={{ fontSize: '0.875rem' }}>Dr. Ahmed Mohammed</div>
        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.65)' }}>
          Chief Information Officer · Information Technology
        </div>
      </div>

      <div className="d-flex justify-content-center gap-2 mb-3">
        <button className="staff-nav-btn d-flex align-items-center justify-content-center" aria-label="Previous">‹</button>
        <button className="staff-nav-btn d-flex align-items-center justify-content-center" aria-label="Next">›</button>
      </div>

      <button className="view-all-btn w-100 py-2" type="button">View All Employee</button>
    </section>
  );
}
