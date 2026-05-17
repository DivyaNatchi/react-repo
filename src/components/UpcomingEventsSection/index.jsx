import { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import './upcoming-events.scss';
import LocationIcon from '../../assets/images/location-tick-icon.svg';
import ClockIcon from '../../assets/images/clock-icon.svg';
import img1 from '../../assets/images/upcoming-events-1.png';
import img2 from '../../assets/images/upcoming-events-2.png';
import img3 from '../../assets/images/upcoming-events-3.png';
import img4 from '../../assets/images/upcoming-events-4.png';

const toKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const allEvents = [
  { id: 1, date: '2025-07-04', dots: ['warm', 'blue'], image: img1, category: 'ENTERTAINMENT', title: 'Summerland at Doha Festival City', location: 'Location', time: '09:00 pm' },
  { id: 2, date: '2025-07-08', dots: ['blue'],          image: img2, category: 'ENTERTAINMENT', title: 'Summerland at Doha Festival City', location: 'Location', time: '09:00 pm' },
  { id: 3, date: '2025-07-14', dots: ['warm', 'blue'], image: img1, category: 'ENTERTAINMENT', title: 'Summerland at Doha Festival City', location: 'Location', time: '09:00 pm' },
  { id: 4, date: '2025-07-14', dots: ['warm', 'blue'], image: img2, category: 'ENTERTAINMENT', title: 'Summerland at Doha Festival City', location: 'Location', time: '09:00 pm' },
  { id: 5, date: '2025-07-14', dots: ['warm', 'blue'], image: img3, category: 'ENTERTAINMENT', title: 'Summerland at Doha Festival City', location: 'Location', time: '09:00 pm' },
  { id: 6, date: '2025-07-14', dots: ['warm', 'blue'], image: img4, category: 'ENTERTAINMENT', title: 'Summerland at Doha Festival City', location: 'Location', time: '09:00 pm' },
  { id: 7, date: '2025-07-21', dots: ['warm', 'blue'], image: img2, category: 'ENTERTAINMENT', title: 'Summerland at Doha Festival City', location: 'Location', time: '09:00 pm' },
  { id: 8, date: '2025-07-31', dots: ['blue', 'warm'], image: img3, category: 'ENTERTAINMENT', title: 'Summerland at Doha Festival City', location: 'Location', time: '09:00 pm' },
];

const eventsByDate = allEvents.reduce((acc, ev) => {
  (acc[ev.date] ??= []).push(ev);
  return acc;
}, {});

// Unique dot colors per date (max 2)
const dotsByDate = Object.fromEntries(
  Object.entries(eventsByDate).map(([date, evs]) => [
    date,
    [...new Set(evs.flatMap((e) => e.dots))].slice(0, 2),
  ])
);

function CustomDayButton({ day, modifiers, ...props }) {
  const key   = toKey(day.date);
  const dots  = dotsByDate[key] ?? [];
  const cls   = [
    'cal-day-btn',
    modifiers.selected ? 'is-selected' : '',
    modifiers.today    ? 'is-today'    : '',
    modifiers.outside  ? 'is-outside'  : '',
  ].filter(Boolean).join(' ');

  return (
    <button {...props} className={cls}>
      <span className="cal-day-num">{day.date.getDate()}</span>
      {dots.length > 0 && (
        <span className="cal-day-dots" aria-hidden="true">
          {dots.map((color, i) => (
            <span key={i} className={`cal-dot cal-dot--${color}`} />
          ))}
        </span>
      )}
    </button>
  );
}

export default function UpcomingEventsSection() {
  const [selectedDate, setSelectedDate] = useState(new Date(2025, 6, 14));
  const [month, setMonth]               = useState(new Date(2025, 6, 1));

  const key       = toKey(selectedDate);
  const dayEvents = eventsByDate[key] ?? [];
  const label     = selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <section className="upcoming-events-section section-card" aria-labelledby="events-title">
      <h3 className="fw-bold mb-3" id="events-title">Upcoming Events</h3>

      <DayPicker
        mode="single"
        selected={selectedDate}
        onSelect={(date) => date && setSelectedDate(date)}
        month={month}
        onMonthChange={setMonth}
        showOutsideDays
        components={{ DayButton: CustomDayButton }}
        classNames={{
          root:              'rdp-wrap',
          months:            'rdp-months',
          month:             'rdp-month',
          month_caption:     'rdp-caption',
          caption_label:     'rdp-caption-label',
          nav:               'rdp-nav',
          button_previous:   'rdp-btn-prev',
          button_next:       'rdp-btn-next',
          month_grid:        'rdp-grid',
          weekdays:          'rdp-weekdays',
          weekday:           'rdp-weekday',
          weeks:             'rdp-weeks',
          week:              'rdp-week',
          day:               'rdp-day',
          day_button:        'cal-day-btn',
        }}
      />

      <hr className="cal-divider" />
      <p className="cal-selected-label fw-bold mb-2">{label}</p>

      <div className="event-list scroll-fade d-flex flex-column gap-2">
        {dayEvents.length === 0 && (
          <p className="text-muted mb-0">No events on this day.</p>
        )}
        {dayEvents.map((ev) => (
          <article key={ev.id} className="event-card d-flex gap-3 p-3">
            <img src={ev.image} alt={ev.title} className="event-thumb flex-shrink-0" loading="lazy" />
            <div className="d-flex flex-column gap-1 min-w-0">
              <span className="event-category text-uppercase">{ev.category}</span>
              <p className="event-title fw-semibold mb-0">{ev.title}</p>
              <div className="d-flex gap-1">
                <span className="event-meta d-flex align-items-center justify-content-between">
                  <img src={LocationIcon} alt="" aria-hidden="true" className="event-meta-icon" />
                  {ev.location}
                </span>
                <span className="event-meta d-flex align-items-center justify-content-between">
                  <img src={ClockIcon} alt="" aria-hidden="true" className="event-meta-icon" />
                  {ev.time}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
