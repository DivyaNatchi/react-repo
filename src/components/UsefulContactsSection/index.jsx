import './useful-contacts.scss';

const contacts = [
  { id: 1, name: 'Employee Relations' },
  { id: 2, name: 'General Services' },
  { id: 3, name: 'QFZ Procurement' },
  { id: 4, name: 'QFZ IT Helpdesk' },
  { id: 5, name: 'HR Services' },
  { id: 6, name: 'QFZ Leaves' },
];

export default function UsefulContactsSection() {
  return (
    <section className="useful-emails p-3" aria-labelledby="useful-emails-title">
      <h3 className="fw-semibold mb-2" id="useful-emails-title">Useful Emails</h3>
      {contacts.map((c) => (
        <div key={c.id} className="email-item d-flex align-items-center gap-2 py-2">
          <div className="email-avatar d-flex align-items-center justify-content-center" aria-hidden="true">👤</div>
          <span className="email-name flex-grow-1">{c.name}</span>
          <a href="#" className="email-link" aria-label={`Email ${c.name}`} onClick={(e) => e.preventDefault()}>↗</a>
        </div>
      ))}
    </section>
  );
}
