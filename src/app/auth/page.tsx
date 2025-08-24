import Link from 'next/link';
import CustomCursor from '../components/CustomCursor';
import '../styles/animations.css';

export default function AuthHome() {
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
        
        <div className="flex items-center justify-center min-h-screen px-6 relative z-10">
          <div className="max-w-md w-full bg-gradient-to-br from-slate-900/60 to-gray-900/60 p-8 rounded-3xl backdrop-blur-md border border-purple-500/20 shadow-2xl shadow-purple-500/10">
            <h1 className="text-4xl font-bold mb-8 text-center gradient-text">Welcome to Campus Connect</h1>
            <div className="space-y-20">
              <div className="mb-8">
                <Link href="/auth/register">
                  <button className="btn-3d w-full bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 text-white py-4 rounded-2xl text-lg font-semibold hover:from-emerald-700 hover:via-green-700 hover:to-emerald-800 transition-all duration-500 shadow-2xl shadow-emerald-500/20">
                    Register as Student 🎓
                  </button>
                </Link>
              </div>
              <div className="mt-8">
                <Link href="/auth/login">
                  <button className="btn-3d w-full bg-gradient-to-r from-purple-600 via-violet-600 to-purple-700 text-white py-4 rounded-2xl text-lg font-semibold hover:from-purple-700 hover:via-violet-700 hover:to-purple-800 transition-all duration-500 shadow-2xl shadow-purple-500/20">
                    Student Login 🔐
                  </button>
                </Link>
              </div>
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
      </div>
    </>
  );
}
