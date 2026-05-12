import './documents.scss';

const documents = [
  { id: 1, name: 'Implicit Knowledge' },
  { id: 2, name: 'Implicit Knowledge' },
  { id: 3, name: 'Implicit Knowledge' },
  { id: 4, name: 'Implicit Knowledge' },
  { id: 5, name: 'Implicit Knowledge' },
];

export default function DocumentsSection() {
  return (
    <section className="documents-section p-3" aria-labelledby="docs-title">
      <h3 className="fw-semibold mb-3" id="docs-title">Files &amp; Documents</h3>
      {documents.map((doc) => (
        <div key={doc.id} className="doc-item d-flex align-items-center gap-2 py-2">
          <span className="doc-icon" aria-hidden="true">📄</span>
          <span className="doc-name flex-grow-1">{doc.name}</span>
          <button className="doc-download" aria-label={`Download ${doc.name}`}>↓</button>
        </div>
      ))}
    </section>
  );
}
