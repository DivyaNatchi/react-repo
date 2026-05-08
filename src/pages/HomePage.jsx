import WelcomeSection from '../components/WelcomeSection';
import LatestNewsSection from '../components/LatestNewsSection';
import CalendarWidget from '../components/CalendarWidget';
import WorldClockWidget from '../components/WorldClockWidget';
import LinksOfInterestSection from '../components/LinksOfInterestSection';
import DocumentsSection from '../components/DocumentsSection';
import TrainingAndDevelopmentSection from '../components/TrainingAndDevelopmentSection';
import MicrosoftToolsSection from '../components/MicrosoftToolsSection';
import DiscountsAndPromotionsSection from '../components/DiscountsAndPromotionsSection';

export default function HomePage() {
  return (
    <div className="d-flex flex-column gap-3">
      <WelcomeSection />
      <LatestNewsSection />

      <div className="d-flex gap-3">
        <div className="flex-grow-1 min-w-0">
          <CalendarWidget />
        </div>
        <div style={{ width: 300, flexShrink: 0 }}>
          <WorldClockWidget />
        </div>
      </div>

      <div className="d-flex gap-3">
        <div className="flex-grow-1 min-w-0">
          <LinksOfInterestSection />
        </div>
        <div className="flex-grow-1 min-w-0">
          <DocumentsSection />
        </div>
      </div>

      <div className="d-flex gap-3">
        <div style={{ width: 240, flexShrink: 0 }}>
          <TrainingAndDevelopmentSection />
        </div>
        <div className="flex-grow-1 min-w-0">
          <MicrosoftToolsSection />
        </div>
      </div>

      <DiscountsAndPromotionsSection />
    </div>
  );
}
