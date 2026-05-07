import SettingsPanel from '../components/SettingsPanel.jsx';

export default function SettingsPage() {
  return (
    <section className="page-section">
      <h2>Settings</h2>
      <p>
        Use this area for configuration screens, environment details, or
        deployment status components.
      </p>
      <SettingsPanel />
    </section>
  );
}
