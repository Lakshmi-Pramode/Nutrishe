import React from 'react';
import { Plus, Heart } from 'lucide-react';

const Dashboard = ({ user }) => {
  if (!user) return <div className="p-10">Connecting to NutriShe...</div>;
  return (
    <div className="p-6">
      <header className="mb-8">
        <h1 className="text-2xl font-bold">Welcome back, {user.name.split(' ')[0]}!</h1>
        <p className="text-gray-400 text-sm">Here's your wellness overview</p>
      </header>
      <div className="bg-white rounded-[2.5rem] p-8 shadow-sm mb-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-bold text-gray-700">Today's Nutrition</h2>
          <Plus className="text-gray-300" />
        </div>
        <div className="flex items-center justify-around">
          <div className="w-32 h-32 rounded-full border-[12px] border-pink-50 border-t-pink-400 flex items-center justify-center">
            <div className="text-center font-bold">
               <p className="text-[10px] text-gray-400 uppercase">Protein</p>
               <p>{user?.nutrition?.protein?.current || 0}g</p>
            </div>
          </div>
          <div className="text-sm font-bold text-gray-500 space-y-2">
            <p>Protein: {user?.nutrition?.protein?.current || 0}g</p>
            <p>Carbs: {user?.nutrition?.carbs?.current || 0}g</p>
            <p>Fats: {user?.nutrition?.fats?.current || 0}g</p>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-[2rem] p-6">
        <h3 className="font-bold mb-4 flex items-center gap-2"><Heart size={18} className="text-pink-400"/> Insights</h3>
        <div className="bg-teal-50 border border-teal-100 p-4 rounded-2xl">
          <p className="text-teal-800 font-bold text-sm">Iron Levels {user.ironStatus}</p>
          <p className="text-teal-600 text-xs">Try adding spinach to your next meal!</p>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;