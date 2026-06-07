import React from 'react';
import { Shield, Sparkles, HeartHandshake, Award, CheckCircle } from 'lucide-react';

export default function About() {
  const values = [
    {
      title: 'Professionalism',
      desc: 'Our engineers and developers undergo continuous evaluation to stay matched with international tech standards.',
      icon: Award,
      color: 'text-amber-500 bg-amber-500/10'
    },
    {
      title: 'Quality Workmanship',
      desc: 'Whether soldering components or writing web code, we build for structural durability and clean optimization.',
      icon: Shield,
      color: 'text-blue-500 bg-blue-500/10'
    },
    {
      title: 'Customer-Focused Service',
      desc: 'We map layouts exactly to budgets, deliver complete user support, and offer easy-to-understand feedback.',
      icon: HeartHandshake,
      color: 'text-emerald-500 bg-emerald-500/10'
    }
  ];

  const clientSegments = [
    'Corporate Businesses & Startups',
    'Educational Centers & Academies',
    'Independent Entrepreneurs',
    'Students & Academic Researchers',
    'Individuals seeking personal tech setups'
  ];

  return (
    <section
      id="about"
      className="py-24 bg-slate-900 border-t border-b border-slate-800 relative overflow-hidden"
    >
      {/* Decorative vectors */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left panel: Detailed Narrative */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400 mb-2">Who We Are</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans">
                Dedicated to Delivering <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-amber-500 font-black">Reliable Solutions</span>
              </h2>
            </div>

            <p className="text-slate-300 text-base leading-relaxed">
              At <strong className="text-white">Humility Infotech</strong>, our mission is to deliver durable technology services 
              and highly creative digital designs to corporate enterprises, organizations, independent researchers, students, 
              and individuals across Oyo State, Nigeria, and beyond. 
            </p>

            <p className="text-slate-400 text-sm leading-relaxed">
              We understand that the digital landscape moves extremely fast. That is why we combine rigorous engineering repairs 
              with cutting-edge branding design, cinematic video production, and custom responsive web architectures. Every task is approached 
              with absolute integrity and clean structural precision.
            </p>

            {/* Who We Serve tags */}
            <div className="space-y-3 pt-2">
              <p className="text-xs font-semibold tracking-wider uppercase text-slate-400">Who We Empower:</p>
              <div className="flex flex-wrap gap-2">
                {clientSegments.map((segment, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-slate-850 border border-slate-800"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-blue-500" />
                    <span>{segment}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right panel: Quality Pillars Grid */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-1 px-1.5 inline-flex items-center gap-2 rounded-lg bg-slate-950/40 border border-slate-800 mb-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span className="text-xs text-slate-400 font-mono">OUR PILLARS OF WORKMANSHIP</span>
            </div>

            <div className="grid grid-cols-1 gap-5">
              {values.map((val, idx) => {
                const IconComponent = val.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-950/60 border border-slate-850 hover:border-slate-800 text-left transition-colors flex items-start gap-4"
                  >
                    <div className={`p-3 rounded-xl shrink-0 ${val.color}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white mb-1">{val.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{val.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Micro Callout */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-blue-900/20 to-slate-950 border border-blue-900/30 text-left text-xs text-slate-300">
              ⚡ <strong>Local Locations:</strong> Operating active service centers physically based in <strong>Ibadan</strong> and <strong>Ogbomosho</strong> to guarantee fast turnarounds and direct client support.
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
