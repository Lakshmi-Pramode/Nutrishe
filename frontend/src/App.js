import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import MealTracker from './components/MealTracker';
import GroceryPlanner from './components/GroceryPlanner';
import LeftoverGenerator from './components/LeftoverGenerator';
import Profile from './components/Profile';
import BottomNav from './components/BottomNav';
import GroceryScanner from './components/GroceryScanner'; // New Import

function App() {
  const [view, setView] = useState('landing'); 
  const [activeTab, setActiveTab] = useState('home');
  const [user, setUser] = useState(null);

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setView('app');
  };

  // 1. Landing View
  if (view === 'landing') {
    return <LandingPage onStart={(mode) => setView(mode)} />;
  }

  // 2. Auth View
  if (view === 'login' || view === 'signup') {
    return <Auth mode={view} onAuthSuccess={handleAuthSuccess} onBack={() => setView('landing')} />;
  }

  // 3. Bill Upload View (Full Screen)
  if (view === 'scanner') {
    return <GroceryScanner onBack={() => setView('app')} />;
  }

  // 4. Main App Content Logic
  const renderContent = () => {
    switch(activeTab) {
      case 'home': 
        return <Dashboard user={user} onUploadClick={() => setView('scanner')} />;
      case 'meals': 
        return <MealTracker user={user} />;
      case 'grocery': 
        return <GroceryPlanner onUploadClick={() => setView('scanner')} />;
      case 'leftovers': 
        return <LeftoverGenerator />;
      case 'profile': 
        return <Profile user={user} onLogout={() => {
          localStorage.removeItem('token');
          setUser(null);
          setView('landing');
        }} />;
      default: 
        return <Dashboard user={user} />;
    }
  };

  // 5. Main Layout with Bottom Navigation
  return (
    <div className="max-w-md mx-auto min-h-screen bg-[#FDF2F8] relative pb-20 shadow-2xl overflow-x-hidden">
      <div className="h-full overflow-y-auto hide-scrollbar">
        {renderContent()}
      </div>
      
      {/* Navigation Bar */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;