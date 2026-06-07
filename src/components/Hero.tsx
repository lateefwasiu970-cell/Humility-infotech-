import React from 'react';
import { MessageSquare, Calendar, ArrowRight, Monitor, Cpu, Palette, Video } from 'lucide-react';
import { OFFICE_CONTACTS } from '../data';

interface HeroProps {
  onOpenQuote: () => void;
  onScrollToContact: () => void;
}

export default function Hero({ onOpenQuote, onScrollToContact }: HeroProps) {
  
  const servicesList = [
    { name: 'Computer Engineering', icon: Cpu, color: 'text-amber-500' },
    { name: 'Website Development', icon: Monitor, color: 'text-blue-500' },
    { name: 'Graphics Design', icon: Palette, color: 'text-purple-500' },
    { name: 'Video Editing', icon: Video, color: 'text-emerald-500' }
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-20 flex items-center bg-[#0F172A] text-white overflow-hidden"
    >
      {/* Immersive Futuristic Background Graphics & Gradients */}
      <div className="absolute inset-0 z-0">
        {/* Soft grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />
        
        {/* Neon Light Spheres (Glowing orbs) */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl" />

        {/* Diagonal Light Line */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/10 to-transparent transform skew-x-12 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Dynamic Core Pitch */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div>
              {/* Premium Badge */}
              <div 
                id="hero-badge"
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[11px] uppercase tracking-widest font-mono">Guaranteed Technical Excellence</span>
              </div>

              {/* Main Headline */}
              <h1 
                id="hero-title"
                className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white font-sans"
              >
                Technology Solutions <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-400 to-amber-500">
                  That Help Your Business Grow
                </span>
              </h1>
            </div>

            {/* Supportive Paragraph detailing specific core capabilities */}
            <p 
              id="hero-desc"
              className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed"
            >
              Humility Infotech provides high-fidelity <strong className="text-blue-400">Computer Engineering</strong>, 
              stunning <strong className="text-purple-400">Graphics Design</strong>, cinematic <strong className="text-emerald-400">Video Editing</strong>, 
              and state-of-the-art <strong className="text-amber-400">Website Design & Development</strong>. 
              We transform your ideas into scalable commercial success.
            </p>

            {/* List of Services with micro icons */}
            <div className="grid grid-cols-2 gap-3.5 max-w-lg" id="hero-services-bullets">
              {servicesList.map((service, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-slate-900/60 border border-slate-800/40 hover:border-slate-700/60 transition-colors"
                >
                  <service.icon className={`w-4 h-4 ${service.color}`} />
                  <span className="text-xs sm:text-sm text-slate-200 font-medium">{service.name}</span>
                </div>
              ))}
            </div>

            {/* Clear Call-To-Action buttons as specified by the user */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2" id="hero-ctas">
              <button
                id="hero-btn-quote"
                onClick={onOpenQuote}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-slate-900 bg-amber-500 hover:bg-amber-400 active:scale-95 transition-all text-sm shadow-md shadow-amber-500/10 cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-btn-contact"
                onClick={onScrollToContact}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-750 active:scale-95 transition-all text-sm cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-blue-400" />
                <span>Contact Us</span>
              </button>

              <a
                id="hero-btn-whatsapp"
                href={`https://wa.me/234${OFFICE_CONTACTS.whatsappNumber.slice(1)}?text=${encodeURIComponent(OFFICE_CONTACTS.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-white bg-emerald-600 hover:bg-emerald-500 active:scale-95 transition-all text-sm"
              >
                <MessageSquare className="w-4 h-4 text-white fill-current/10" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Side: High-tech Visual Composition & Active Terminal Mock */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0" id="hero-graphic">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Glow frame */}
              <div className="absolute inset-x-4 inset-y-4 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-2xl opacity-10 blur-xl" />
              
              {/* Main Technical Panel */}
              <div className="relative bg-slate-900/90 border border-slate-800 p-6 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-sm">
                
                {/* Header Dots */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">HUMILITY-GATEWAY-v2.6</span>
                </div>

                {/* Simulated Diagnostic Grid */}
                <div className="space-y-4 font-mono text-xs">
                  <div className="p-3.5 rounded-lg bg-slate-950/85 border border-slate-850 text-slate-300">
                    <div className="flex items-center justify-between text-blue-400 font-semibold mb-2 text-[10px]">
                      <span>SYSTEM SERVICES SUMMARY</span>
                      <span className="px-1.5 py-0.5 rounded bg-blue-500/10">ACTIVE</span>
                    </div>
                    <ul className="space-y-1 text-slate-400 text-[11px]">
                      <li className="flex items-center justify-between">
                        <span>• COMPUTER REPAIRS</span> <span>[OPTIMAL]</span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>• LOGOS & BRANDING</span> <span>[CREATIVE]</span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>• MOTION EDITING</span> <span>[4K UHD]</span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>• RESPONSIVE WEB</span> <span>[SECURE]</span>
                      </li>
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-lg bg-slate-950/85 border border-slate-850 text-slate-300">
                    <div className="flex justify-between items-center text-amber-500 font-semibold mb-2 text-[10px]">
                      <span>CLIENT SATISFACTION RATE</span>
                      <span>100%</span>
                    </div>
                    {/* Visual Progress Bar */}
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-blue-500 to-amber-500 h-full w-[100%] rounded-full animate-pulse" />
                    </div>
                    <div className="flex justify-between text-[9px] text-slate-500 mt-1">
                      <span>Professional Support</span>
                      <span>Zero Downtime</span>
                    </div>
                  </div>

                  {/* Interactive Consultation Card */}
                  <div className="p-4 rounded-xl bg-gradient-to-tr from-slate-950 to-slate-900 border border-slate-800/80">
                    <p className="text-yellow-500 font-bold mb-1 tracking-tight text-[11px]">PROJECT ROADMAP INITIATOR</p>
                    <p className="text-slate-400 text-[10px] mb-3">Estimate web development & design pricing instantly using our database engine.</p>
                    <button
                      onClick={onOpenQuote}
                      className="w-full py-2 bg-blue-600 hover:bg-blue-500 active:scale-97 text-center rounded-lg text-white font-semibold text-xs transition-all cursor-pointer"
                    >
                      OPEN COST CALCULATOR
                    </button>
                  </div>
                </div>

              </div>

              {/* Little Floating Badge */}
              <div className="absolute -bottom-4 -left-4 bg-slate-900 border border-slate-800 p-3 rounded-xl shadow-lg flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 leading-none">Locations</p>
                  <p className="text-xs font-bold text-white">Ibadan & Ogbomosho</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
