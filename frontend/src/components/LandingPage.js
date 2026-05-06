import React from 'react';
import { Heart } from 'lucide-react';

const LandingPage = ({ onStart }) => (
  <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center">
    <div className="w-20 h-20 bg-pink-50 rounded-3xl flex items-center justify-center mb-8 rotate-12">
      <Heart className="text-pink-400" size={40} fill="currentColor" />
    </div>
    <h1 className="text-4xl font-black text-gray-800 leading-tight mb-4">
      Smart Nutrition and Budget Planning for Women
    </h1>
    <p className="text-gray-400 text-sm mb-12 max-w-xs leading-relaxed">
      Your all-in-one platform for health tracking, meal planning, and reducing food waste.
    </p>
    <div className="space-y-4 w-full max-w-xs">
      <button onClick={() => onStart('signup')} className="w-full py-4 bg-pink-400 text-white rounded-2xl font-bold shadow-lg shadow-pink-100 active:scale-95 transition">
        Get Started Free
      </button>
      <button onClick={() => onStart('login')} className="w-full py-4 bg-white text-gray-600 rounded-2xl font-bold border border-gray-100 active:scale-95 transition">
        Login
      </button>
    </div>
    <p className="mt-12 text-[10px] text-gray-300 font-bold uppercase tracking-widest">© 2026 NutriShe</p>
  </div>
);

export default LandingPage;