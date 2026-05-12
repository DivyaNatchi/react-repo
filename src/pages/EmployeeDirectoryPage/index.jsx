import { useState } from 'react';
import './employee-directory.scss';

const filters = ['All', 'Information Technology', 'Human Resource', 'Finance'];

const deptClass = { 'Information Technology': 'dept-it', 'Finance': 'dept-finance', 'Human Resource': 'dept-hr' };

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
      <div className="d-flex align-items-center gap-3 flex-wrap">
        <div className="flex-grow-1" style={{ maxWidth: 320 }}>
          <div className="search-wrap" style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748b' }}>🔍</span>
            <input
              type="search"
              placeholder="Search"
              aria-label="Search employees"
              style={{ width: '100%', height: 38, border: '1.5px solid #E2E8F0', borderRadius: 100, paddingLeft: 36, paddingRight: 12, fontSize: '0.875rem', outline: 'none', background: '#fff' }}
            />
          </div>
        </div>
        <div className="filter-tabs">
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-tab${active === f ? ' active' : ''}`}
              onClick={() => setActive(f)}
              type="button"
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="directory-grid">
        {filtered.map((emp) => (
          <div key={emp.id} className="directory-card">
            <div className="dir-avatar" aria-hidden="true">👤</div>
            <div className="dir-name">{emp.name}</div>
            <div className="dir-title">{emp.title}</div>
            <span className={`dir-dept ${deptClass[emp.dept] || ''}`}>{emp.dept}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
