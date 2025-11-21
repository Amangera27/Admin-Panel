
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatCards from './components/StatCards';
import AudienceGrowthChart from './components/AudienceGrowthChart';
import ImpressionsChart from './components/ImpressionsChart';
import UserStatusReport from './components/UserStatusReport';
import TrafficChannelsChart from './components/TrafficChannelsChart';
import TopActivePages from './components/TopActivePages';
import Login from './pages/login/Login';
import SalesAnalytics from './pages/analytics/SalesAnalytics';
import TrafficAnalytics from './pages/analytics/TrafficAnalytics';
import EngagementAnalytics from './pages/analytics/EngagementAnalytics';
import Inbox from './pages/inbox/Inbox';
import Chat from './pages/chat/Chat';
import Users from './pages/users/Users';
import Settings from './pages/settings/Settings';

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState('Dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  const renderContent = () => {
    switch(activePage) {
      case 'Dashboard':
        return (
          <>
            <StatCards />
            <div className="mt-4 grid grid-cols-12 gap-4 md:mt-6 md:gap-6 2xl:mt-7.5 2xl:gap-7.5">
              <div className="col-span-12 xl:col-span-8">
                <AudienceGrowthChart />
              </div>
              <div className="col-span-12 xl:col-span-4">
                <ImpressionsChart />
              </div>
              <div className="col-span-12 lg:col-span-5">
                <UserStatusReport />
              </div>
              <div className="col-span-12 lg:col-span-3">
                <TrafficChannelsChart />
              </div>
              <div className="col-span-12 lg:col-span-4">
                <TopActivePages />
              </div>
            </div>
          </>
        );
      case 'Sales': return <SalesAnalytics />;
      case 'Traffic': return <TrafficAnalytics />;
      case 'Engagement': return <EngagementAnalytics />;
      case 'Inbox': return <Inbox />;
      case 'Chat': return <Chat />;
      case 'Users': return <Users />;
      case 'Settings': return <Settings isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />;
      default:
        return (
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md h-96 flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-custom-text-dark dark:text-white mb-2">Welcome to {activePage}</h1>
                <p className="text-custom-text-light dark:text-slate-400">This is a placeholder page. The content for {activePage} will be displayed here.</p>
            </div>
          </div>
        );
    }
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="dark:bg-slate-900">
        <div className="flex h-screen overflow-hidden">
        <Sidebar 
            sidebarOpen={sidebarOpen} 
            setSidebarOpen={setSidebarOpen} 
            activePage={activePage}
            setActivePage={setActivePage}
            onLogout={handleLogout}
        />

        <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
            <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <main>
            <div className="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">
                {renderContent()}
            </div>
            </main>
        </div>
        </div>
    </div>
  );
};

export default App;
