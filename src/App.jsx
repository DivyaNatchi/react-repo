import { useState } from 'react';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import EmployeeDirectoryPage from './pages/EmployeeDirectoryPage';
import TrainingPage from './pages/TrainingPage';
import DiscountsPage from './pages/DiscountsPage';
import UpcomingEventsSection from './components/UpcomingEventsSection';

const pageMap = {
  home: { component: HomePage, hasRightSidebar: true },
  directory: { component: EmployeeDirectoryPage, hasRightSidebar: false },
  training: { component: TrainingPage, hasRightSidebar: false },
  discounts: { component: DiscountsPage, hasRightSidebar: false },
};

function HomeRightSidebar() {
  return (
    <>
      <UpcomingEventsSection />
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
      // onNavigate={setActivePage}
      onNavigate={() => setActivePage('home')}
      rightSidebar={page.hasRightSidebar ? <HomeRightSidebar /> : null}
    >
      <PageComponent />
    </MainLayout>
  );
}
