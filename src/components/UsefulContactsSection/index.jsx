import './useful-contacts.scss';
import UserIcon  from '../../assets/images/man-icon.svg';

const contacts = [
  { id: 1, name: 'Employee Relations' },
  { id: 2, name: 'General Services'   },
  { id: 3, name: 'QFZ Procurement'    },
  { id: 4, name: 'QFZ IT Helpdesk'    },
  { id: 5, name: 'HR Services'        },
  { id: 6, name: 'QFZ Leaves'         },
];

export default function UsefulContactsSection() {
  return (
    <section className="useful-contacts-section section-card" aria-labelledby="useful-emails-title">
      <h3 className="fw-bold mb-3" id="useful-emails-title">Useful Emails</h3>
      <ul className="contact-list scroll-fade list-unstyled mb-0">
        {contacts.map((c) => (
          <li key={c.id}>
            <a href="#" className="contact-row d-flex align-items-center gap-2" aria-label={`Email ${c.name}`}>
              <div className="contact-avatar flex-shrink-0 d-flex align-items-center justify-content-center" aria-hidden="true">
                <img src={UserIcon} alt="" className="contact-avatar-icon" />
              </div>
              <span className="contact-name fw-semibold flex-grow-1">{c.name}</span>
              <span className="contact-arrow flex-shrink-0" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
