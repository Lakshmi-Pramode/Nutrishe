import React, { useState } from 'react';
import { Edit2, Check, MapPin, Briefcase, Target, Heart } from 'lucide-react';
import axios from 'axios';

const Profile = ({ user, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    age: user?.age || 28,
    city: user?.city || 'San Francisco',
    lifestyle: user?.lifestyle || 'Working Professional',
    focus: user?.focus || 'Energy & Iron Boost'
  });

  const handleSave = async () => {
    setIsEditing(false);
    try {
      const token = localStorage.getItem('token');
      await axios.put('http://localhost:5000/api/users/me', profile, {
        headers: { 'x-auth-token': token }
      });
      console.log("Profile Updated");
    } catch (err) {
      console.error("Failed to update profile", err);
    }
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header Profile Section */}
      <div className="bg-brand-pink p-8 pt-12 flex flex-col items-center rounded-b-[3rem] shadow-sm">
        <div className="relative">
          <div className="w-24 h-24 bg-pink-200 rounded-full border-4 border-white flex items-center justify-center text-pink-500 text-3xl font-bold shadow-sm">
            {user?.name ? user.name.charAt(0) : 'S'}
          </div>
          <button className="absolute bottom-0 right-0 bg-white p-1.5 rounded-full shadow-md text-pink-400">
            <Edit2 size={14} />
          </button>
        </div>
        <h2 className="mt-4 text-xl font-bold text-gray-800">{user?.name || "Sarah Johnson"}</h2>
        <p className="text-gray-400 text-sm">{user?.email || "sarah.johnson@email.com"}</p>
      </div>

      <div className="p-6 space-y-8">
        {/* Personal Information */}
        <section>
          <div className="flex justify-between items-center mb-4 px-2">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <UserIcon size={12} /> Personal Information
            </h3>
            <button 
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className="text-pink-400 text-xs font-bold"
            >
              {isEditing ? 'Save' : 'Edit'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-2xl">
              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Age</p>
              <input 
                disabled={!isEditing}
                type="number"
                value={profile.age}
                onChange={(e) => setProfile({...profile, age: e.target.value})}
                className="bg-transparent font-bold text-gray-700 w-full outline-none"
              />
            </div>
            <div className="bg-gray-50 p-4 rounded-2xl">
              <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">City</p>
              <input 
                disabled={!isEditing}
                type="text"
                value={profile.city}
                onChange={(e) => setProfile({...profile, city: e.target.value})}
                className="bg-transparent font-bold text-gray-700 w-full outline-none"
              />
            </div>
          </div>

          <div className="mt-4 bg-gray-50 p-4 rounded-2xl">
            <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Lifestyle Type</p>
            <select 
              disabled={!isEditing}
              value={profile.lifestyle}
              onChange={(e) => setProfile({...profile, lifestyle: e.target.value})}
              className="bg-transparent font-bold text-gray-700 w-full outline-none appearance-none"
            >
              <option>Working Professional</option>
              <option>Student</option>
              <option>Athlete</option>
              <option>Stay-at-home Parent</option>
            </select>
          </div>
        </section>

        {/* Health Goals */}
        <section>
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2 mb-4 px-2">
            <Target size={12} /> Health Goals
          </h3>
          
          <div className="space-y-4">
            <div className="bg-white border border-pink-50 p-5 rounded-[2rem] shadow-sm flex items-center justify-between">
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Primary Focus</p>
                <p className="font-bold text-gray-700">{profile.focus}</p>
              </div>
              <div className="w-10 h-10 bg-pink-50 rounded-full flex items-center justify-center text-pink-400">
                <Heart size={20} />
              </div>
            </div>

            <div className="bg-white border border-pink-50 p-5 rounded-[2rem] shadow-sm flex items-center justify-between opacity-60">
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Diet Preference</p>
                <p className="font-bold text-gray-700">Balanced (Everything)</p>
              </div>
              <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400">
                <Check size={20} />
              </div>
            </div>
          </div>
        </section>

        <button onClick={onLogout} className="w-full py-4 bg-gray-800 text-white rounded-2xl font-bold shadow-lg shadow-gray-200 active:scale-95 transition-transform">
          Logout
        </button>
      </div>
    </div>
  );
};

// Simple helper icon
const UserIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
);

export default Profile;