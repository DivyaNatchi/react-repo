import './calendar.scss';
import calendarIcon from '../../assets/images/calendar-icon.svg';
import prevArrow from '../../assets/images/start-arrow-icon.svg';
import nextArrow from '../../assets/images/end-arrow-icon.svg';

const dates = [
  { num: '01', day: 'MON', active: true },
  { num: '02', day: 'TUE' },
  { num: '03', day: 'WED' },
  { num: '04', day: 'THU' },
  { num: '05', day: 'FRI' },
  { num: '06', day: 'SAT' },
  { num: '07', day: 'SUN' },
];

const meetings = [
  { bgClass: 'bg-red',  label: 'MEETING', title: 'Ahmed Mohamed Technical Meeting', time: '9:00 AM - 10:00 AM' },
  { bgClass: 'bg-teal', label: 'MEETING', title: 'Ahmed Mohamed Technical Meeting', time: '9:00 AM - 10:00 AM' },
];

export default function CalendarWidget() {
  return (
    <section className="calendar-widget section-card h-100" aria-labelledby="calendar-title">

      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h3 className="fw-bold mb-3" id="calendar-title">My Calendar</h3>
        <div className="d-flex align-items-center gap-2">
          <div className="month-pill d-flex align-items-center gap-2 rounded-pill bg-subtle">
            <img src={calendarIcon} alt="" aria-hidden="true" className="cal-header-icon opacity-75" />
            <span className="month-label fw-medium text-dark">August</span>
          </div>
          <div className="d-flex gap-2">
            <button className="cal-nav-btn d-flex align-items-center justify-content-center border-0 rounded-circle" aria-label="Previous month">
              <span className="cal-nav-icon d-block" style={{ '--icon-url': `url(${prevArrow})` }} aria-hidden="true" />
            </button>
            <button className="cal-nav-btn d-flex align-items-center justify-content-center border-0 rounded-circle" aria-label="Next month">
              <span className="cal-nav-icon d-block" style={{ '--icon-url': `url(${nextArrow})` }} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Day strip */}
      <div className="calendar-dates d-flex gap-2 overflow-x-auto mb-3" role="list" aria-label="Week dates">
        {dates.map((d) => (
          <div key={d.num} className={`date-item d-flex flex-column align-items-center gap-1 flex-shrink-0${d.active ? ' active' : ''}`} role="listitem">
            <div className="date-num-box d-flex align-items-center justify-content-center fw-medium">
              {d.num}
            </div>
            <span className="date-day fw-medium text-uppercase">{d.day}</span>
          </div>
        ))}
      </div>

      {/* Events */}
      <div className="d-flex flex-column gap-2">
        {meetings.map((m, i) => (
          <div key={i} className={`meeting-card ${m.bgClass} p-3 rounded-3 text-white`}>
            <div className="d-flex align-items-center justify-content-between mb-1">
              <span className="meeting-label fw-medium text-uppercase">{m.label}</span>
              <span className="meeting-time-badge fw-medium rounded-pill">{m.time}</span>
            </div>
            <div className="meeting-title fw-bold text-white">{m.title}</div>
          </div>
        ))}
      </div>

    </section>
  );
}
