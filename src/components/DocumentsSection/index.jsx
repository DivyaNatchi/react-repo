import './documents.scss';
import FileIcon from '../../assets/images/file-icon.svg';

const documents = [
  { id: 1, name: 'Implicit Knowledge' },
  { id: 2, name: 'Implicit Knowledge' },
  { id: 3, name: 'Implicit Knowledge' },
  { id: 4, name: 'Implicit Knowledge' },
  { id: 5, name: 'Implicit Knowledge' },
  { id: 6, name: 'Implicit Knowledge' },
  { id: 7, name: 'Implicit Knowledge' },
  { id: 7, name: 'Implicit Knowledge' },
];

export default function DocumentsSection() {
  return (
    <section className="files-documents-section section-card h-100" aria-labelledby="docs-title">
      <h3 className="fw-bold mb-3" id="docs-title">Files &amp; Documents</h3>
      <ul className="doc-list scroll-fade d-flex flex-column gap-2 list-unstyled mb-0">
        {documents.map((doc) => (
          <li key={doc.id}>
            <a href="#" className="doc-item bg-warm d-flex align-items-center justify-content-between gap-2 rounded-3 px-3 py-3 text-decoration-none text-dark">
              <span className="fw-semibold">{doc.name}</span>
              <img src={FileIcon} alt="Download" className="doc-icon" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
