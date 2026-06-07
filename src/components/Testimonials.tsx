import React, { useState } from 'react';
import { TESTIMONIALS } from '../data';
import { Star, MessageSquare, ChevronLeft, ChevronRight, User } from 'lucide-react';

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const handlePrev = () => {
    setActiveIdx(prev => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx(prev => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, idx) => (
      <Star
        key={idx}
        className={`w-4 h-4 ${idx < rating ? 'text-amber-400 fill-amber-400' : 'text-slate-700'}`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-24 bg-[#0F172A] relative">
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-[size:24px_24px] opacity-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-blue-500 mb-2">Success Stories</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Hear From Our Clients
          </h2>
          <p className="text-slate-400 text-sm">
            Read comments from proprietors, directors, apparel brands, and retail owners across Oyo State who rely on Humility Infotech.
          </p>
        </div>

        {/* Testimonials Presentation Carousel & Grid Desktop Adaptive combo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Static left highlights panel */}
          <div className="lg:col-span-4 text-left space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Trusted by 150+ <br className="hidden sm:inline" />
              Clients Nationally
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              We focus on building customer partnerships that last years. We take pride in responding promptly to system emergencies.
            </p>
            <div className="flex gap-2">
              <button
                id="testimonial-prev-btn"
                onClick={handlePrev}
                className="p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-450 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                id="testimonial-next-btn"
                onClick={handleNext}
                className="p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-450 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Slider panel (Responsive active view) */}
          <div className="lg:col-span-8 w-full">
            <div className="relative min-h-[280px] bg-slate-900/60 border border-slate-800/80 p-8 sm:p-10 rounded-3xl shadow-xl flex flex-col justify-between text-left backdrop-blur-sm">
              
              {/* Graphic quotes */}
              <span className="absolute top-4 right-10 text-8xl text-blue-500/10 font-serif leading-none select-none pointer-events-none">”</span>

              {/* Star Rating & Content text */}
              <div className="space-y-4">
                <div className="flex items-center gap-1">
                  {renderStars(TESTIMONIALS[activeIdx].rating)}
                </div>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed italic">
                  "{TESTIMONIALS[activeIdx].content}"
                </p>
              </div>

              {/* Client Info Grid */}
              <div className="flex items-center gap-3.5 pt-6 border-t border-slate-800 mt-6">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-white">
                    {TESTIMONIALS[activeIdx].name}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-400">
                    {TESTIMONIALS[activeIdx].role} {TESTIMONIALS[activeIdx].company ? `at ${TESTIMONIALS[activeIdx].company}` : ''}
                  </p>
                </div>
              </div>

            </div>

            {/* Slider Dots indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIdx(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeIdx === idx ? 'w-8 bg-amber-500' : 'w-2 bg-slate-800 hover:bg-slate-700'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
