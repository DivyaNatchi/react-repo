import './prayer-time.scss';
import mosqueIcon from '../../assets/images/mosque-icon.svg';

export default function PrayerTimeWidget() {
  return (
    <div className="prayer-card d-flex align-items-center justify-content-between" role="region" aria-label="Prayer time">

      <div className="card-body d-flex flex-column">
        <p>Next Prayer</p>
        <div className="card-detail d-flex flex-column">
          <h2>Dhuhr</h2>
          <time>5:18 PM</time>
        </div>
      </div>

      <span
        className="nav-icon"
        style={{ maskImage: `url(${mosqueIcon})`, WebkitMaskImage: `url(${mosqueIcon})` }}
        aria-hidden="true"
      />

    </div>
  );
}
