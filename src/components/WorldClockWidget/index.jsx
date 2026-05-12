import './world-clock.scss';

const clocks = [
  { city: 'Qatar',               time: '09:43', ampm: 'AM', offset: null,        date: 'Friday, Dec 01, 2023' },
  { city: 'United Arab Emirates', time: '10:43', ampm: 'AM', offset: '1.5h ahead', date: 'Friday, Dec 01, 2023' },
  { city: 'Washington, PA',      time: '02:43', ampm: 'AM', offset: '7h behind',  date: 'Friday, Dec 01, 2023' },
];

export default function WorldClockWidget() {
  return (
    <section className="world-clock p-3" aria-labelledby="world-clock-title">
      <h3 className="fw-semibold mb-3" id="world-clock-title">World Clock</h3>
      {clocks.map((c) => (
        <div key={c.city} className="clock-row d-flex align-items-center gap-3 py-2">
          <div className="clock-city">{c.city}</div>
          <div className="clock-time">{c.time}<sup>{c.ampm}</sup></div>
          <div className="text-end">
            {c.offset && <span className="clock-offset">{c.offset}</span>}
            <span className="clock-date">{c.date}</span>
          </div>
        </div>
      ))}
    </section>
  );
}
