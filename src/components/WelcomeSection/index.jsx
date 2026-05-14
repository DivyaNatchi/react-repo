import './welcome.scss';
import PrayerTimeWidget from '../PrayerTimeWidget';
import sunnyIcon from '../../assets/images/Sunny-icon.svg';
import clockIcon from '../../assets/images/clock-icon.svg';

export default function WelcomeSection() {
  return (
    <div className="welcome-section p-4">
      <div className="d-flex flex-column flex-md-row gap-3 align-items-flex-start">
        <div className="flex-grow-1">
          <p className="info-label fw-medium text-muted text-uppercase mb-1">Good Morning</p>
          <h2 className="text-dark fw-bold mb-3">
            Welcome, <span className="text-orange">Ahmed</span> 👋
          </h2>
          <button className="check-in-btn d-inline-flex align-items-center gap-2 px-3 py-1 mb-3 rounded-pill fw-semibold" type="button">
            <span className="dot rounded-circle flex-shrink-0" />
            Check In :&nbsp; 3:00 PM
          </button>
          <div className="d-flex gap-4 flex-wrap">
            <div className="d-flex align-items-center gap-2">
              <div className="icon-wrap bg-white d-flex align-items-center justify-content-center rounded-circle">
                <img src={sunnyIcon} alt="" aria-hidden="true" className="info-icon" />
              </div>
              <div>
                <div className="info-label fw-medium text-muted text-uppercase">Weather</div>
                <div className="info-value">
                  <span className="info-highlight fw-bold text-blue">39°C</span>
                  <span> Mostly Sunny</span>
                </div>
              </div>
            </div>
            <div className="d-flex align-items-center gap-2">
              <div className="icon-wrap bg-white d-flex align-items-center justify-content-center rounded-circle">
                <img src={clockIcon} alt="" aria-hidden="true" className="info-icon" />
              </div>
              <div>
                <div className="info-label fw-medium text-muted text-uppercase">Date &amp; Time</div>
                <div className="info-value">
                  <span className="info-highlight fw-bold text-blue">3:00 PM</span>
                  <span> Wednesday, 01 Jan 2025</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <PrayerTimeWidget />
      </div>
    </div>
  );
}
