import WelcomeSection from '../components/WelcomeSection';
import CalendarWidget from '../components/CalendarWidget';
import LatestNewsSection from '../components/LatestNewsSection';
import WorldClockWidget from '../components/WorldClockWidget';
import LinksOfInterestSection from '../components/LinksOfInterestSection';
import DocumentsSection from '../components/DocumentsSection';
import TrainingAndDevelopmentSection from '../components/TrainingAndDevelopmentSection';
import MicrosoftToolsSection from '../components/MicrosoftToolsSection';
import DiscountsAndPromotionsSection from '../components/DiscountsAndPromotionsSection';

export default function HomePage({ onNavigate }) {
  return (
    <div className="d-flex flex-column gap-3">
      <WelcomeSection />
      <LatestNewsSection />

      <div className="row flex-lg-row flex-column g-3 align-items-stretch">
        <div className="col-12 col-lg-6">
          <CalendarWidget />
        </div>
        <div className="col-12 col-lg-6">
          <WorldClockWidget />
        </div>
      </div>      

      <div className="d-flex flex-lg-row flex-column gap-3">
        <div className="flex-grow-1 min-w-0">
          <LinksOfInterestSection />
        </div>
        <div className="flex-grow-1 min-w-0">
          <DocumentsSection />
        </div>
      </div>      

      <div className="row g-3 align-items-stretch">
        <div className="col-12 col-lg-3">
          <TrainingAndDevelopmentSection onNavigate={onNavigate} />
        </div>
        <div className="col-12 col-lg-9">
          <MicrosoftToolsSection />
        </div>
      </div>

      <DiscountsAndPromotionsSection onNavigate={onNavigate} />

    </div>
  );
}
