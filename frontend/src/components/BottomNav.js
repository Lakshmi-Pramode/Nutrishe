import React from 'react';
import { Home, Heart, Utensils, ShoppingCart, User } from 'lucide-react';

const BottomNav = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', icon: <Home size={24}/> },
    { id: 'leftovers', icon: <Heart size={24}/> },
    { id: 'meals', icon: <Utensils size={24}/> },
    { id: 'grocery', icon: <ShoppingCart size={24}/> },
    { id: 'profile', icon: <User size={24}/> },
  ];

  return (
    <nav className="fixed bottom-0 max-w-md w-full bg-white flex justify-around py-4 border-t border-gray-100">
      {tabs.map((tab) => (
        <button key={tab.id} onClick={() => setActiveTab(tab.id)}
          className={activeTab === tab.id ? 'text-pink-500' : 'text-gray-300'}>
          {tab.icon}
        </button>
      ))}
    </nav>
  );
};
export default BottomNav;