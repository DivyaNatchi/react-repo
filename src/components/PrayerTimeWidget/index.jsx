import './prayer-time.scss';
import mosqueIcon from '../../assets/images/mosque-icon.svg';

export default function PrayerTimeWidget() {
  return (
    <div className="prayer-card d-flex align-items-center justify-content-between" role="region" aria-label="Prayer time">

      <div className="card-body d-flex flex-column">
        <p className="fw-medium text-white text-uppercase">Next Prayer</p>
        <div className="card-detail d-flex flex-column">
          <h2 className="fw-medium text-white">Dhuhr</h2>
          <time className="fw-bold text-white d-block">5:18 PM</time>
        </div>
      </div>

      <span
        className="nav-icon d-block align-self-end flex-shrink-0"
        style={{ maskImage: `url(${mosqueIcon})`, WebkitMaskImage: `url(${mosqueIcon})` }}
        aria-hidden="true"
      />

    </div>
  );
}
