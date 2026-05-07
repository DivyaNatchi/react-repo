export default function HomeSummary() {
  return (
    <div className="info-grid">
      <article className="info-card">
        <span className="info-label">Build</span>
        <strong>Vite</strong>
        <p>Fast local development and production.</p>
      </article>

      <article className="info-card">
        <span className="info-label">Deploy</span>
        <strong>Azure DevOps</strong>
        <p>The existing Dev.</p>
      </article>
    </div>
  );
}
