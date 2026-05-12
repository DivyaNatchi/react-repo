import './upcoming-events.scss';

const CAL_DAYS = ['S','M','T','W','T','F','S'];
const CAL_GRID = [
  [27,28,29,30,1,2,3],
  [4,5,6,7,8,9,10],
  [11,12,13,14,15,16,17],
  [18,19,20,21,22,23,24],
  [25,26,27,28,29,30,31],
];

const events = [
  { id: 1, image: 'https://picsum.photos/seed/ev1/120/80', category: 'ENTERTAINMENT', title: 'Summerland at Doha Festival City', location: 'Location', time: '09:00 pm' },
  { id: 2, image: 'https://picsum.photos/seed/ev2/120/80', category: 'ENTERTAINMENT', title: 'Summerland at Doha Festival City', location: 'Location', time: '09:00 pm' },
  { id: 3, image: 'https://picsum.photos/seed/ev3/120/80', category: 'ENTERTAINMENT', title: 'Summerland at Doha Festival City', location: 'Location', time: '09:00 pm' },
  { id: 4, image: 'https://picsum.photos/seed/ev4/120/80', category: 'ENTERTAINMENT', title: 'Summerland at Doha Festival City', location: 'Location', time: '09:00 pm' },
];

export default function UpcomingEventsSection() {
  return (
    <section aria-labelledby="events-title">
      <h3 className="fw-semibold mb-3" id="events-title">Upcoming Events</h3>

      <div className="mini-calendar p-2 mb-3">
        <div className="d-flex align-items-center justify-content-between mb-2">
          <span className="fw-semibold" style={{ fontSize: '0.8125rem' }}>July 2025</span>
          <div className="d-flex gap-1">
            <button className="btn btn-sm p-0 px-1 text-muted" aria-label="Previous month">‹</button>
            <button className="btn btn-sm p-0 px-1 text-muted" aria-label="Next month">›</button>
          </div>
        </div>
        <div className="mini-cal-grid">
          {CAL_DAYS.map((d, i) => <div key={i} className="cal-day-label">{d}</div>)}
          {CAL_GRID.flat().map((day, i) => {
            const isOther = (i < 5 && day > 20) || (i > 26 && day < 15);
            const isToday = day === 14 && !isOther;
            return (
              <div key={i} className={`cal-day${isToday ? ' today' : ''}${isOther ? ' other-month' : ''}`}>
                {day}
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-muted mb-2" style={{ fontSize: '0.75rem', fontWeight: 600 }}>Monday, July 14</p>

      <div className="d-flex flex-column gap-2">
        {events.map((ev) => (
          <article key={ev.id} className="event-card d-flex gap-2 p-2">
            <img src={ev.image} alt={ev.title} className="event-thumb" />
            <div className="flex-grow-1 min-w-0">
              <span className="event-category mb-1">{ev.category}</span>
              <div className="event-title mb-1">{ev.title}</div>
              <div className="d-flex gap-2 flex-wrap">
                <span className="text-muted" style={{ fontSize: '0.62rem' }}>📍 {ev.location}</span>
                <span className="text-muted" style={{ fontSize: '0.62rem' }}>🕒 {ev.time}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
