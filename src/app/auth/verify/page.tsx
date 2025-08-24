'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import CustomCursor from '../../components/CustomCursor';
import '../../styles/animations.css';

export default function VerifyEmail() {
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('Invalid verification link');
      return;
    }

    // Verify the token
    fetch('/api/auth/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    })
      .then(response => response.json())
      .then(data => {
        if (data.success) {
          setStatus('success');
          setMessage('Email verified successfully! Your account has been created.');
        } else {
          setStatus('error');
          setMessage(data.message || 'Verification failed');
        }
      })
      .catch(() => {
        setStatus('error');
        setMessage('An error occurred during verification');
      });
  }, [token]);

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
            
            {status === 'loading' && (
              <>
                <div className="text-center mb-8">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-emerald-500 rounded-full animate-spin flex items-center justify-center">
                    <div className="w-10 h-10 bg-gray-950 rounded-full"></div>
                  </div>
                  <h1 className="text-3xl font-bold gradient-text">Verifying Email...</h1>
                  <p className="text-gray-400 mt-4">Please wait while we verify your email address.</p>
                </div>
              </>
            )}

            {status === 'success' && (
              <>
                <div className="text-center mb-8">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h1 className="text-3xl font-bold gradient-text">Email Verified! 🎉</h1>
                  <p className="text-gray-300 mt-4">{message}</p>
                </div>
                
                <div className="space-y-4">
                  <Link href="/auth/login">
                    <button className="btn-3d w-full bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 text-white py-4 rounded-2xl text-lg font-semibold hover:from-emerald-700 hover:via-green-700 hover:to-emerald-800 transition-all duration-500 shadow-2xl shadow-emerald-500/20">
                      Login Now 🚀
                    </button>
                  </Link>
                  <Link href="/">
                    <button className="btn-3d w-full bg-gradient-to-r from-purple-600 via-violet-600 to-purple-700 text-white py-4 rounded-2xl text-lg font-semibold hover:from-purple-700 hover:via-violet-700 hover:to-purple-800 transition-all duration-500 shadow-2xl shadow-purple-500/20">
                      Go to Home 🏠
                    </button>
                  </Link>
                </div>
              </>
            )}

            {status === 'error' && (
              <>
                <div className="text-center mb-8">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <h1 className="text-3xl font-bold text-red-400">Verification Failed ❌</h1>
                  <p className="text-gray-300 mt-4">{message}</p>
                </div>
                
                <div className="space-y-4">
                  <Link href="/auth/register">
                    <button className="btn-3d w-full bg-gradient-to-r from-purple-600 via-violet-600 to-purple-700 text-white py-4 rounded-2xl text-lg font-semibold hover:from-purple-700 hover:via-violet-700 hover:to-purple-800 transition-all duration-500 shadow-2xl shadow-purple-500/20">
                      Try Registering Again 🔄
                    </button>
                  </Link>
                  <Link href="/">
                    <button className="btn-3d w-full bg-gradient-to-r from-gray-600 via-slate-600 to-gray-700 text-white py-4 rounded-2xl text-lg font-semibold hover:from-gray-700 hover:via-slate-700 hover:to-gray-800 transition-all duration-500 shadow-2xl shadow-gray-500/20">
                      Go to Home 🏠
                    </button>
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-32 left-20 floating">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 via-violet-600 to-purple-700 rounded-2xl opacity-50 transform rotate-12 shadow-2xl shadow-purple-500/30"></div>
        </div>
        <div className="absolute bottom-20 right-20 floating">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 via-green-600 to-emerald-700 rounded-full opacity-40 shadow-2xl shadow-emerald-500/20"></div>
        </div>
      </div>
    </>
  );
}
