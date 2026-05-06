import React from 'react';
import { Plus, Clock } from 'lucide-react';

const MealTracker = ({ user }) => {
  // Mock data for the meal list based on your screenshot
  const meals = [
    { name: 'Oatmeal with berries', time: '8:30 AM', p: '8g', c: '45g', f: '7g', cal: 280 },
  ];

  return (
    <div className="p-6 pb-24">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Meal Tracker</h1>
        <p className="text-gray-400 text-sm">Track your daily nutrition intake</p>
      </header>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-pink-50">
          <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Calories</p>
          <p className="text-lg font-bold text-gray-700">880 <span className="text-xs font-normal text-gray-300">/ 2000 kcal</span></p>
        </div>
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-pink-50">
          <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Protein</p>
          <p className="text-lg font-bold text-gray-700">49g <span className="text-xs font-normal text-gray-300">/ 60g</span></p>
        </div>
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-pink-50">
          <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Carbs</p>
          <p className="text-lg font-bold text-gray-700">95g <span className="text-xs font-normal text-gray-300">/ 250g</span></p>
        </div>
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-pink-50">
          <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Fats</p>
          <p className="text-lg font-bold text-gray-700">33g <span className="text-xs font-normal text-gray-300">/ 70g</span></p>
        </div>
      </div>

      {/* Breakfast Section */}
      <div className="bg-white rounded-[2rem] p-6 shadow-sm mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-700 flex items-center gap-2">
            <span className="w-2 h-2 bg-pink-300 rounded-full"></span> Breakfast
          </h3>
          <Plus size={18} className="text-gray-300 cursor-pointer" />
        </div>

        {meals.map((meal, index) => (
          <div key={index} className="bg-gray-50 rounded-2xl p-4 flex justify-between items-center">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-bold text-gray-700">{meal.name}</p>
                <span className="text-[10px] text-gray-400 flex items-center gap-1">
                  <Clock size={10} /> {meal.time}
                </span>
              </div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                P: {meal.p} | C: {meal.c} | F: {meal.f}
              </p>
            </div>
            <p className="font-bold text-gray-700 text-sm">{meal.cal} cal</p>
          </div>
        ))}
      </div>

      {/* Lunch Section Placeholder */}
      <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-dashed border-gray-100 flex justify-between items-center opacity-60">
        <h3 className="font-bold text-gray-400">Lunch</h3>
        <Plus size={18} className="text-gray-300" />
      </div>
    </div>
  );
};

export default MealTracker;