import './calendar.scss';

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
  { color: 'green', title: 'Ahmed Mohamed Technical Meeting', time: '9:00 AM – 10:00 AM' },
  { color: 'blue',  title: 'Ahmed Mohamed Technical Meeting', time: '9:00 AM – 10:00 AM' },
];

export default function CalendarWidget() {
  return (
    <section className="calendar-widget p-3" aria-labelledby="calendar-title">
      <div className="d-flex align-items-center gap-2 mb-3">
        <span aria-hidden="true">📅</span>
        <span className="fw-semibold" id="calendar-title">My Calendar</span>
        <span className="text-muted" style={{ fontSize: '0.8125rem' }}>August</span>
        <div className="d-flex gap-1 ms-auto">
          <button className="btn btn-sm btn-outline-secondary py-0 px-2" aria-label="Previous month">‹</button>
          <button className="btn btn-sm btn-outline-secondary py-0 px-2" aria-label="Next month">›</button>
        </div>
      </div>

      <div className="calendar-dates mb-3" role="list" aria-label="Week dates">
        {dates.map((d) => (
          <div key={d.num} className={`date-item${d.active ? ' active' : ''}`} role="listitem">
            <span className="date-num">{d.num}</span>
            <span className="date-day">{d.day}</span>
          </div>
        ))}
      </div>

      <div className="d-flex flex-column gap-2">
        {meetings.map((m, i) => (
          <div key={i} className={`meeting-item meeting-${m.color} p-2`}>
            <div className="meeting-type">Meeting</div>
            <div className="meeting-title">{m.title}</div>
            <div className="meeting-time">{m.time}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
