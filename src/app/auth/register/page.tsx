'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import CustomCursor from '../../components/CustomCursor';
import '../../styles/animations.css';

export default function Register() {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/student/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, phone, password }),
      });
      const data = await response.json();
      
      if (data.emailSent) {
        setMessage('✅ Registration initiated! Please check your email and click the verification link to complete your account setup.');
      } else {
        setMessage(data.message || 'Registration failed');
      }
    } catch (error) {
      setMessage('Registration failed. Please try again.');
    }
  };

  return (
    <>
      <CustomCursor />
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-900 to-black text-white overflow-hidden relative pt-20">
        
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-emerald-900/10"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(139,92,246,0.15),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.1),transparent_50%)]"></div>
        </div>
        
        <div className="flex items-center justify-center min-h-screen px-6 py-8 relative z-10">
          <div className="max-w-md w-full bg-gradient-to-br from-slate-900/60 to-gray-900/60 p-8 rounded-3xl backdrop-blur-md border border-purple-500/20 shadow-2xl shadow-purple-500/10">
            <h2 className="text-4xl font-bold mb-8 text-center gradient-text">Student Registration 🎓</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full p-4 rounded-2xl bg-slate-800/50 border border-purple-500/30 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all duration-300"
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full p-4 rounded-2xl bg-slate-800/50 border border-purple-500/30 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all duration-300"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full p-4 rounded-2xl bg-slate-800/50 border border-purple-500/30 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all duration-300"
                required
              />
              <button 
                type="submit" 
                className="btn-3d w-full bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 text-white py-4 rounded-2xl text-lg font-semibold hover:from-emerald-700 hover:via-green-700 hover:to-emerald-800 transition-all duration-500 shadow-2xl shadow-emerald-500/20"
              >
                Register Now 🚀
              </button>
            </form>
            
            {message && (
              <div className={`mt-4 p-4 rounded-2xl text-center ${message.includes('failed') || message.includes('error') ? 'bg-red-500/20 border border-red-500/30 text-red-300' : 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-300'}`}>
                {message}
              </div>
            )}

            <div className="mt-8 text-center">
              <span className="text-gray-400">Already have an account? </span>
              <Link href="/auth/login" className="text-purple-400 hover:text-purple-300 transition-colors duration-300 font-semibold">
                Login here
              </Link>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-20 floating">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 via-violet-600 to-purple-700 rounded-2xl opacity-50 transform rotate-12 shadow-2xl shadow-purple-500/30"></div>
        </div>
        <div className="absolute bottom-20 right-20 floating">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 via-green-600 to-emerald-700 rounded-full opacity-40 shadow-2xl shadow-emerald-500/20"></div>
        </div>
        <div className="absolute top-1/2 right-10 floating" style={{animationDelay: '1s'}}>
          <div className="w-8 h-8 bg-gradient-to-br from-gray-500 to-slate-600 rounded-lg opacity-30 transform -rotate-12 shadow-xl shadow-gray-500/20"></div>
        </div>
      </div>
    </>
  );
}
