import { useState } from 'react';
import './calendar.scss';
import calendarIcon from '../../assets/images/calendar-icon.svg';

const today = new Date();

function getWeekDays(monthStart, weekIndex) {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monthStart);
    d.setDate(1 + weekIndex * 7 + i);
    return d;
  });
}

function daysInMonth(date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}

const meetings = [
  { bgClass: 'bg-red',  label: 'MEETING', title: 'Ahmed Mohamed Technical Meeting', time: '9:00 AM - 10:00 AM' },
  { bgClass: 'bg-teal', label: 'MEETING', title: 'Ahmed Mohamed Technical Meeting', time: '9:00 AM - 10:00 AM' },
];

export default function CalendarWidget() {
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const totalDays  = daysInMonth(today);
  const maxWeek    = Math.ceil(totalDays / 7) - 1;

  const [weekIndex, setWeekIndex]       = useState(0);
  const [selectedDate, setSelectedDate] = useState(today);

  const weekDays  = getWeekDays(monthStart, weekIndex).filter(d => d.getMonth() === today.getMonth());
  const monthLabel = today.toLocaleString('en', { month: 'long' });

  const canPrev = weekIndex > 0;
  const canNext = (weekIndex + 1) * 7 < totalDays;

  return (
    <section className="calendar-widget section-card h-100" aria-labelledby="calendar-title">

      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h3 className="fw-bold mb-3" id="calendar-title">My Calendar</h3>
        <div className="d-flex align-items-center gap-2">
          <div className="month-pill d-flex align-items-center gap-2 rounded-pill bg-subtle">
            <img src={calendarIcon} alt="" aria-hidden="true" className="cal-header-icon opacity-75" />
            <span className="month-label fw-medium text-dark">{monthLabel}</span>
          </div>
          <div className="d-flex gap-2">
            <button
              className="cal-nav-btn d-flex align-items-center justify-content-center border-0 rounded-circle"
              aria-label="Previous week"
              onClick={() => setWeekIndex(i => i - 1)}
              disabled={!canPrev}
            >
              <span className="cal-nav-icon cal-nav-prev d-block" aria-hidden="true" />
            </button>
            <button
              className="cal-nav-btn d-flex align-items-center justify-content-center border-0 rounded-circle"
              aria-label="Next week"
              onClick={() => setWeekIndex(i => i + 1)}
              disabled={!canNext}
            >
              <span className="cal-nav-icon cal-nav-next d-block" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Day strip */}
      <div className="calendar-dates d-flex justify-content-between mb-3" role="list" aria-label="Week dates">
        {weekDays.map((d) => {
          const isActive = d.toDateString() === selectedDate.toDateString();
          const dayNum  = String(d.getDate()).padStart(2, '0');
          const dayName = d.toLocaleDateString('en', { weekday: 'short' }).toUpperCase();

          return (
            <div
              key={dayNum}
              className={`date-item d-flex flex-column align-items-center gap-1 flex-shrink-0${isActive ? ' active' : ''}`}
              role="listitem"
              onClick={() => setSelectedDate(d)}
            >
              <div className="date-num-box d-flex align-items-center justify-content-center fw-medium">
                {dayNum}
              </div>
              <span className="date-day fw-medium text-uppercase">{dayName}</span>
            </div>
          );
        })}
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
