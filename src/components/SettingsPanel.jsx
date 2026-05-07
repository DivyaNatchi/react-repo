const settings = [
  'list One',
  'List Two',
  'List Three',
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
