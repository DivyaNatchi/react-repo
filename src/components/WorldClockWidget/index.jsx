import './world-clock.scss';

const clocks = [
  { city: 'Qatar',                time: '09:43', ampm: 'AM', offset: null,         date: 'Friday, Dec 01, 2023' },
  { city: 'United Arab Emirates', time: '10:43', ampm: 'AM', offset: '1.5h ahead', date: 'Friday, Dec 01, 2023' },
  { city: 'Washington, PA',       time: '02:43', ampm: 'AM', offset: '7h behind',  date: 'Friday, Dec 01, 2023' },
];

export default function WorldClockWidget() {
  return (
    <section className="world-clock section-card h-100" aria-labelledby="world-clock-title">
      <h3 className="fw-bold mb-3" id="world-clock-title">World Clock</h3>

      <div className="world-clock-list scroll-fade d-flex flex-column gap-2">
        {clocks.map((c) => (
          <div key={c.city} className="tile-card bg-rose">
            <p className="clock-location fw-medium text-muted mb-2">{c.city}</p>
            <div className="d-flex align-items-end gap-3">
              <div className="d-flex align-items-start gap-1">
                <span className="clock-hours fw-semibold text-primary">{c.time}</span>
                <span className="clock-ampm fw-semibold text-primary">{c.ampm}</span>
              </div>
              <div className="d-flex flex-column justify-content-end">
                {c.offset && <span className="clock-meta fw-semibold text-primary">{c.offset}</span>}
                <span className="clock-meta text-muted">{c.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
