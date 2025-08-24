'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import CustomCursor from './components/CustomCursor';
import ScrollReveal from './components/ScrollReveal';
import './styles/animations.css';

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        const xPos = (clientX / innerWidth - 0.5) * 20;
        const yPos = (clientY / innerHeight - 0.5) * 20;
        
        heroRef.current.style.transform = `rotateX(${yPos}deg) rotateY(${xPos}deg)`;
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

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
        
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center relative z-10">
          <div className="absolute inset-0 opacity-30">
            <div className="w-full h-full bg-gradient-to-br from-purple-950/20 to-emerald-950/10"></div>
          </div>
          
          <div ref={heroRef} className="text-center z-10 perspective-1000 max-w-6xl mx-auto px-6">
            <div className="floating">
              <h1 className="text-7xl md:text-9xl font-bold mb-6 gradient-text">
                Campus Connect
              </h1>
            </div>
            
            <ScrollReveal>
              <p className="text-2xl md:text-3xl mb-8 text-purple-200">
                Where Indian Students Meet <span className="gradient-text">Opportunity</span>
              </p>
            </ScrollReveal>
            
            <ScrollReveal className="delay-300">
              <p className="text-lg md:text-xl mb-12 text-gray-400 max-w-3xl mx-auto leading-relaxed">
                The revolutionary platform connecting students with part-time jobs in their local community. 
                Earn money, build skills, and prepare for the crypto future.
              </p>
            </ScrollReveal>
            
            <ScrollReveal className="delay-500">
              <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                <Link href="/auth">
                  <button className="btn-3d bg-gradient-to-r from-purple-600 via-violet-600 to-purple-700 text-white px-12 py-4 rounded-full text-xl font-semibold hover:from-purple-700 hover:via-violet-700 hover:to-purple-800 transition-all duration-500 glow shadow-2xl shadow-purple-500/25">
                    Start as Student 🎓
                  </button>
                </Link>
                <Link href="/vendor">
                  <button className="btn-3d bg-gradient-to-r from-slate-700 via-gray-700 to-slate-800 border border-emerald-500/30 text-white px-12 py-4 rounded-full text-xl font-semibold hover:from-slate-600 hover:via-gray-600 hover:to-slate-700 hover:border-emerald-400/50 transition-all duration-500 shadow-2xl shadow-emerald-500/10">
                    Post Jobs 💼
                  </button>
                </Link>
              </div>
            </ScrollReveal>
          </div>
          
          {/* Floating Elements */}
          <div className="absolute top-20 left-20 floating">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 via-violet-600 to-purple-700 rounded-2xl opacity-60 transform rotate-12 shadow-2xl shadow-purple-500/30"></div>
          </div>
          <div className="absolute bottom-20 right-20 floating">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 via-green-600 to-emerald-700 rounded-full opacity-50 shadow-2xl shadow-emerald-500/20"></div>
          </div>
          <div className="absolute top-1/2 left-10 floating">
            <div className="w-12 h-12 bg-gradient-to-br from-slate-600 via-gray-600 to-slate-700 rounded-2xl opacity-60 transform -rotate-12 shadow-2xl shadow-slate-500/20"></div>
          </div>
          <div className="absolute top-32 right-32 floating">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-600 via-violet-500 to-purple-700 rounded-full opacity-50 shadow-2xl shadow-purple-500/25"></div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-6">
          <ScrollReveal>
            <h2 className="text-5xl font-bold text-center mb-16 gradient-text">
              Why Campus Connect?
            </h2>
          </ScrollReveal>
          
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            <ScrollReveal>
              <div className="card-3d bg-gradient-to-br from-blue-900/40 to-purple-900/40 p-8 rounded-3xl backdrop-blur-md border border-blue-400/30 hover:border-blue-300/50 transition-all duration-500">
                <div className="card-inner">
                  <div className="text-6xl mb-6 filter drop-shadow-lg">�</div>
                  <h3 className="text-2xl font-bold mb-4 text-blue-200">Instant Payments</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Get paid immediately after work completion. No more waiting for cash from vendors. 
                    Experience the future of instant digital transactions.
                  </p>
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal className="delay-200">
              <div className="card-3d bg-gradient-to-br from-emerald-900/40 to-teal-900/40 p-8 rounded-3xl backdrop-blur-md border border-emerald-400/30 hover:border-emerald-300/50 transition-all duration-500">
                <div className="card-inner">
                  <div className="text-6xl mb-6 filter drop-shadow-lg">⚡</div>
                  <h3 className="text-2xl font-bold mb-4 text-emerald-200">Flexible Work</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Find part-time jobs that fit around your class schedule. Work when you want, 
                    where you want. Complete freedom and flexibility.
                  </p>
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal className="delay-400">
              <div className="card-3d bg-gradient-to-br from-violet-900/40 to-fuchsia-900/40 p-8 rounded-3xl backdrop-blur-md border border-violet-400/30 hover:border-violet-300/50 transition-all duration-500">
                <div className="card-inner">
                  <div className="text-6xl mb-6 filter drop-shadow-lg">🚀</div>
                  <h3 className="text-2xl font-bold mb-4 text-violet-200">Future Ready</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Optional crypto upgrade available. Learn digital payments while earning. 
                    Prepare for the Web3 revolution with real experience.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 px-6 bg-gradient-to-r from-slate-950/40 to-gray-950/40 relative z-10">
          <ScrollReveal>
            <h2 className="text-5xl font-bold text-center mb-16 gradient-text">
              How It Works
            </h2>
          </ScrollReveal>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-12">
              <ScrollReveal>
                <div className="flex items-center space-x-8">
                  <div className="floating w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-2xl font-bold">1</div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-blue-300">Register & Create Profile</h3>
                    <p className="text-gray-300">Sign up as a student or vendor. Complete your profile in minutes.</p>
                  </div>
                </div>
              </ScrollReveal>
              
              <ScrollReveal className="delay-200">
                <div className="flex items-center space-x-8">
                  <div className="floating w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center text-2xl font-bold">2</div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-green-300">Find Jobs or Post Work</h3>
                    <p className="text-gray-300">Students browse local jobs. Vendors post tasks and requirements.</p>
                  </div>
                </div>
              </ScrollReveal>
              
              <ScrollReveal className="delay-400">
                <div className="flex items-center space-x-8">
                  <div className="floating w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-2xl font-bold">3</div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-yellow-300">Work & Get Paid</h3>
                    <p className="text-gray-300">Complete tasks and receive instant payment. Build your reputation.</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6 text-center">
          <ScrollReveal>
            <h2 className="text-5xl font-bold mb-8 gradient-text">
              Ready to Transform Your Future?
            </h2>
          </ScrollReveal>
          
          <ScrollReveal className="delay-200">
            <p className="text-xl mb-12 text-gray-300 max-w-2xl mx-auto">
              Join thousands of students and vendors already using Campus Connect to build better connections and opportunities.
            </p>
          </ScrollReveal>
          
          <ScrollReveal className="delay-400">
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
              <Link href="/job-list">
                <button className="btn-3d bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-4 rounded-full text-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 glow">
                  Browse Jobs 🔍
                </button>
              </Link>
              <Link href="/auth">
                <button className="btn-3d border-2 border-blue-500 text-blue-300 px-12 py-4 rounded-full text-xl font-semibold hover:bg-blue-500 hover:text-white transition-all duration-300">
                  Get Started Free
                </button>
              </Link>
            </div>
          </ScrollReveal>
        </section>
      </div>
    </>
  );
}
