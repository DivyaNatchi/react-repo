import { useState } from 'react';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import EmployeeDirectoryPage from './pages/EmployeeDirectoryPage';
import TrainingPage from './pages/TrainingPage';
import DiscountsPage from './pages/DiscountsPage';
import UpcomingEventsSection from './components/UpcomingEventsSection';
import ApplicationsSection from './components/ApplicationsSection';
import StaffDirectorySection from './components/StaffDirectorySection';
import ReportIssueSection from './components/ReportIssueSection';
import UsefulContactsSection from './components/UsefulContactsSection';

const pageMap = {
  home: { component: HomePage, hasRightSidebar: true },
  directory: { component: EmployeeDirectoryPage, hasRightSidebar: false },
  training: { component: TrainingPage, hasRightSidebar: false },
  discounts: { component: DiscountsPage, hasRightSidebar: false },
};

function HomeRightSidebar({ onNavigate }) {
  return (
    <>
      <UpcomingEventsSection />
      <ApplicationsSection />
      <StaffDirectorySection onNavigate={onNavigate} />
      <ReportIssueSection />
      <UsefulContactsSection />
    </>
  );
}


export default function App() {
  const [activePage, setActivePage] = useState('home');

  const page = pageMap[activePage] ?? pageMap.home;
  const PageComponent = page.component;

  return (
    <MainLayout
      activePage={activePage}
      onNavigate={setActivePage}
      rightSidebar={page.hasRightSidebar ? <HomeRightSidebar onNavigate={setActivePage} /> : null}
    >
      <PageComponent onNavigate={setActivePage} />
    </MainLayout>
  );
}
