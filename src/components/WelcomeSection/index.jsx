import './welcome.scss';
import PrayerTimeWidget from '../PrayerTimeWidget';

export default function WelcomeSection() {
  return (
    <div className="welcome-section p-4">
      <div className="d-flex gap-3 align-items-flex-start">
        <div className="flex-grow-1">
          <p className="text-muted mb-1" style={{ fontSize: '0.8125rem' }}>Good Morning</p>
          <h2 className="greeting-name mb-3">
            Welcome, <span className="name-highlight">Ahmed</span> 👋
          </h2>
          <button className="check-in-btn d-inline-flex align-items-center gap-2 px-3 py-1 mb-3" type="button">
            <span className="dot" />
            Check In &bull; 3:00 PM
          </button>
          <div className="d-flex gap-4 flex-wrap">
            <div className="d-flex align-items-center gap-2 text-muted" style={{ fontSize: '0.8125rem' }}>
              <span>🌡️</span>
              <span className="fw-medium text-dark">39°C</span>
              <span>Mostly Sunny</span>
            </div>
            <div className="d-flex align-items-center gap-2 text-muted" style={{ fontSize: '0.8125rem' }}>
              <span>🕒</span>
              <span className="fw-medium text-dark">3:00 PM</span>
              <span>Wednesday, 01 Jan 2025</span>
            </div>
          </div>
        </div>
        <PrayerTimeWidget />
      </div>
    </div>
  );
}
