import { useState } from 'react';
import StaffImg from '../../assets/images/staff-img1.png';
import './employee-directory.scss';

const filters = ['All', 'Information Technology', 'Human Resource', 'Finance'];

const employees = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  name: 'Dr. Ahmed Mohammed',
  title: 'Chief Information Officer',
  dept: ['Information Technology', 'Finance', 'Human Resource'][i % 3],
}));

export default function EmployeeDirectoryPage() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? employees : employees.filter((e) => e.dept === active);

  return (
    <div className="directory-page">

      <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-3">
        <div className="dir-search">
          <span className="dir-search-icon" aria-hidden="true"></span>
          <input
            type="search"
            className="dir-search-input"
            placeholder="Search"
            aria-label="Search employees"
          />
        </div>
        <div className="d-flex align-items-center flex-wrap gap-2 fw-medium">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className={`dept-filter${active === f ? ' active' : ''}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <hr className="dir-divider" />

      <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-xl-5 g-4">
        {filtered.map((emp) => (
          <div key={emp.id} className="col">
            <div className="emp-card d-flex flex-column align-items-center text-center">
              <div className="emp-avatar mb-3">
                <img src={StaffImg} alt="" aria-hidden="true" className="emp-avatar-img" />
              </div>
              <div className="emp-name fw-bold text-charcoal mb-1">{emp.name}</div>
              <div className="emp-title fw-semibold text-dim mb-2">{emp.title}</div>
              <span className="dept-badge fw-semibold">{emp.dept}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
