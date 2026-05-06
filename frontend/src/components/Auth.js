import React, { useState } from 'react';
import axios from 'axios';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';

const Auth = ({ mode, onAuthSuccess, onBack }) => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // CRITICAL: Map 'signup' mode to 'register' route to match your backend
    const endpoint = mode === 'signup' ? 'register' : 'login';
    
    try {
      const res = await axios.post(`http://localhost:5000/api/users/${endpoint}`, form);
      
      // Store the token in LocalStorage for persistent sessions
      if (res.data.token) {
        localStorage.setItem('token', res.data.token);
      }

      // res.data.user contains the nutrition defaults from your Schema
      onAuthSuccess(res.data.user);
    } catch (err) {
      // Catching specific backend error messages (e.g., "User already exists")
      const message = err.response?.data?.msg || "Authentication Failed. Is the server running?";
      setError(message);
      console.error("Auth Error:", err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 min-h-screen bg-[#FDF2F8] flex flex-col justify-center animate-fade-in">
      <button 
        onClick={onBack} 
        className="absolute top-8 left-8 text-gray-400 hover:text-pink-500 transition-colors"
      >
        <ArrowLeft size={24} />
      </button>

      <div className="mb-8">
        <h2 className="text-4xl font-black text-gray-800 mb-2 capitalize">{mode}</h2>
        <p className="text-gray-400 text-sm italic">
          {mode === 'signup' ? "Start your journey to better health today." : "Welcome back to NutriShe."}
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-center gap-3 rounded-r-xl animate-bounce">
          <AlertCircle size={18} />
          <span className="text-xs font-bold">{error}</span>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'signup' && (
          <input 
            className="w-full p-5 rounded-3xl bg-white border-none shadow-sm focus:ring-2 ring-pink-200 outline-none transition-all" 
            placeholder="Full Name" 
            type="text"
            onChange={e => setForm({...form, name: e.target.value})} 
            required 
          />
        )}
        
        <input 
          className="w-full p-5 rounded-3xl bg-white border-none shadow-sm focus:ring-2 ring-pink-200 outline-none transition-all" 
          type="email" 
          placeholder="Email Address" 
          onChange={e => setForm({...form, email: e.target.value})} 
          required 
        />
        
        <input 
          className="w-full p-5 rounded-3xl bg-white border-none shadow-sm focus:ring-2 ring-pink-200 outline-none transition-all" 
          type="password" 
          placeholder="Password" 
          onChange={e => setForm({...form, password: e.target.value})} 
          required 
          minLength="6"
        />
        
        <button 
          disabled={loading}
          className="w-full py-5 bg-pink-400 text-white rounded-3xl font-bold mt-6 shadow-xl shadow-pink-100 active:scale-95 disabled:opacity-70 transition-all flex items-center justify-center gap-2"
        >
          {loading && <Loader2 className="animate-spin" size={20} />}
          {mode === 'login' ? 'Welcome Back' : 'Create My Account'}
        </button>
      </form>
    </div>
  );
};

export default Auth;