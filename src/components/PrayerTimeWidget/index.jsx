import './prayer-time.scss';

export default function PrayerTimeWidget() {
  return (
    <div className="prayer-widget d-flex flex-column justify-content-center" role="region" aria-label="Prayer time">
      <div className="prayer-label mb-1">Next Prayer</div>
      <div className="prayer-name mb-1">Dhuhr</div>
      <div className="prayer-time">5:18 PM</div>
      <span className="prayer-mosque" aria-hidden="true">🕌</span>
    </div>
  );
}
