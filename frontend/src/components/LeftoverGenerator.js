import React, { useState } from 'react';
import { Search } from 'lucide-react';

const LeftoverGenerator = () => {
  const [tags] = useState(['chicken', 'rice', 'spinach']);
  
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Leftover Recipes</h2>
      <div className="bg-white p-6 rounded-3xl shadow-sm mb-6">
        <p className="text-sm font-bold mb-4">What ingredients do you have?</p>
        <div className="flex gap-2 flex-wrap">
          {tags.map(t => <span key={t} className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-xs font-bold">{t} ×</span>)}
        </div>
      </div>
      <div className="bg-white p-6 rounded-3xl shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold">Chicken & Spinach Fried Rice</h3>
          <span className="bg-pink-50 text-pink-400 text-[10px] px-2 py-1 rounded-lg">60% match</span>
        </div>
        <p className="text-xs text-gray-400 mb-4">15 min • 2 servings</p>
        <button className="w-full py-3 bg-pink-400 text-white rounded-xl font-bold">View Recipe</button>
      </div>
    </div>
  );
};
export default LeftoverGenerator;