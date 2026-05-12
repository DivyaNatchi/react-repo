import WelcomeSection from '../components/WelcomeSection';
import LatestNewsSection from '../components/LatestNewsSection';

export default function HomePage() {
  return (
    <div className="d-flex flex-column gap-3">
      <WelcomeSection />
      <LatestNewsSection />
    </div>
  );
}
