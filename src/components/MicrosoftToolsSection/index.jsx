import './ms-tools.scss';
import Icon1 from '../../assets/images/ms-tools-icon-1.svg';
import Icon2 from '../../assets/images/ms-tools-icon-2.svg';
import Icon3 from '../../assets/images/ms-tools-icon-3.svg';
import Icon4 from '../../assets/images/ms-tools-icon-4.svg';
import ArrowIcon from '../../assets/images/arrow-up-right.svg';

const maskStyle = (url) => ({
  WebkitMask: `url(${url}) center / contain no-repeat`,
  mask:        `url(${url}) center / contain no-repeat`,
});

const tools = [
  { id: 1, name: 'Microsoft Password Reset', icon: Icon1 },
  { id: 2, name: 'General Services',          icon: Icon2 },
  { id: 3, name: 'Outlook',                   icon: Icon3 },
  { id: 4, name: 'OneDrive',                  icon: Icon4 },
  { id: 5, name: 'Teams',                     icon: Icon1 },
  { id: 6, name: 'OneNote',                   icon: Icon2 },
  { id: 7, name: 'To Do',                     icon: Icon3 },
  { id: 8, name: 'WhiteBoard',                icon: Icon4 },
];

export default function MicrosoftToolsSection() {
  return (
    <section className="ms-tools-section section-card h-100 " aria-labelledby="ms-tools-title">
      <h3 className="fw-bold mb-3" id="ms-tools-title">Microsoft Office Online Tools</h3>
      <div className="row g-2 scroll-fade ms-tools-grid">
        {tools.map((tool) => (
          <div key={tool.id} className="col-6">
            <a
              href="#"
              className="tool-card d-flex align-items-center gap-2 p-1 pe-3 text-decoration-none"
              onClick={(e) => e.preventDefault()}
            >
              <span className="tool-icon-box d-flex align-items-center justify-content-center flex-shrink-0">
                <span className="icon-mask" style={maskStyle(tool.icon)} aria-hidden="true" />
              </span>
              <span className="tool-label fw-semibold flex-grow-1">{tool.name}</span>
              <span className="tool-arrow flex-shrink-0" style={maskStyle(ArrowIcon)} aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
