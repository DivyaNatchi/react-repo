import './settings.scss';

const settings = [
  'React entry point configured',
  'Vite output set to dist',
  'Azure pipeline build step added'
];

export default function SettingsPanel() {
  return (
    <ul className="settings-list">
      {settings.map((setting) => (
        <li key={setting}>{setting}</li>
      ))}
    </ul>
  );
}
