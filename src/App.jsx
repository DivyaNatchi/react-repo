import { useMemo, useState } from 'react';
import HomePage from './pages/HomePage.jsx';
import ReportsPage from './pages/ReportsPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';

const pages = [
  { id: 'home', label: 'Home', component: HomePage },
  { id: 'reports', label: 'Reports', component: ReportsPage },
  { id: 'settings', label: 'Settings', component: SettingsPage }
];

export default function App() {
  const [activePage, setActivePage] = useState('home');

  const CurrentPage = useMemo(
    () => pages.find((page) => page.id === activePage)?.component ?? HomePage,
    [activePage]
  );

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">QFZ SharePoint</p>
          <h1>Frontend workspace</h1>
        </div>

        <nav className="nav-tabs" aria-label="Main navigation">
          {pages.map((page) => (
            <button
              key={page.id}
              type="button"
              className={page.id === activePage ? 'active' : ''}
              onClick={() => setActivePage(page.id)}
            >
              {page.label}
            </button>
          ))}
        </nav>
      </header>

      <CurrentPage />
    </main>
  );
}
