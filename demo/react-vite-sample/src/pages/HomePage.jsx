import HomeSummary from '../components/HomeSummary.jsx';

export default function HomePage() {
  return (
    <section className="page-section">
      <h2>Home</h2>
      <p>
        This sample page confirms the React and Vite application shell is ready
        for SharePoint deployment.
      </p>
      <HomeSummary />
    </section>
  );
}
