import './ms-tools.scss';

const tools = [
  { id: 1, name: 'Microsoft Password Reset', icon: '🔐' },
  { id: 2, name: 'General Services',         icon: '⚙️' },
  { id: 3, name: 'Outlook',                  icon: '📧' },
  { id: 4, name: 'OneDrive',                 icon: '☁️' },
  { id: 5, name: 'Teams',                    icon: '💬' },
  { id: 6, name: 'OneNote',                  icon: '📓' },
  { id: 7, name: 'To Do',                    icon: '✅' },
  { id: 8, name: 'WhiteBoard',               icon: '🖊️' },
];

export default function MicrosoftToolsSection() {
  return (
    <section className="ms-tools-section p-3" aria-labelledby="ms-tools-title">
      <h3 className="fw-semibold mb-3" id="ms-tools-title">Microsoft Office Online Tools</h3>
      <div className="row g-1">
        {tools.map((tool) => (
          <div key={tool.id} className="col-6">
            <a
              href="#"
              className="ms-tool-item d-flex align-items-center gap-2 px-2 py-2"
              onClick={(e) => e.preventDefault()}
              aria-label={tool.name}
            >
              <span className="tool-icon d-flex align-items-center justify-content-center flex-shrink-0" aria-hidden="true">
                {tool.icon}
              </span>
              <span className="flex-grow-1">{tool.name}</span>
              <span className="text-muted" style={{ fontSize: '0.7rem' }} aria-hidden="true">↗</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
