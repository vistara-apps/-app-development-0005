import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { Dashboard } from './components/Dashboard';
import { MembershipManagement } from './components/MembershipManagement';
import { EventManagement } from './components/EventManagement';
import { Communication } from './components/Communication';
import { Fundraising } from './components/Fundraising';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'members':
        return <MembershipManagement />;
      case 'events':
        return <EventManagement />;
      case 'communication':
        return <Communication />;
      case 'fundraising':
        return <Fundraising />;
      default:
        return <Dashboard />;
    }
  };
  
  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AppShell>
  );
}

export default App;