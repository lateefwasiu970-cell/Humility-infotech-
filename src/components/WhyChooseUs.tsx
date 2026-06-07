import React from 'react';
import { ShieldCheck, CheckSquare, Clock, DollarSign, Smile, Zap, LifeBuoy } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data';

export default function WhyChooseUs() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-blue-400" />;
      case 'CheckSquare':
        return <CheckSquare className="w-5 h-5 text-purple-400" />;
      case 'Clock':
        return <Clock className="w-5 h-5 text-amber-500" />;
      case 'DollarSign':
        return <DollarSign className="w-5 h-5 text-emerald-400" />;
      case 'Smile':
        return <Smile className="w-5 h-5 text-pink-400" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-yellow-400" animate-pulse="true" />;
      case 'LifeBuoy':
        return <LifeBuoy className="w-5 h-5 text-teal-400" />;
      default:
        return <CheckSquare className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <section id="why-choose-us" className="py-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-6 text-left">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-blue-500 mb-2">Our Commitments</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Why Oyo State Businesses Trust <span className="text-blue-500">Humility Infotech</span>
            </h2>
          </div>
          <div className="lg:col-span-6 text-left lg:text-right">
            <p className="text-slate-400 text-sm sm:text-base max-w-lg lg:ml-auto">
              Our culture revolves around humility, honesty, rigorous quality checks, 
              and user responsiveness. We build sustainable digital products.
            </p>
          </div>
        </div>

        {/* Bento Grid or Layout Card list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              id={`why-card-${idx}`}
              className="p-5 rounded-2xl bg-slate-950/40 border border-slate-850 hover:bg-slate-950/80 hover:border-slate-800 transition-all duration-200 text-left flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center border border-slate-800 mb-4 shadow-sm shadow-black">
                  {getIcon(item.iconName)}
                </div>
                <h3 className="text-sm font-extrabold text-white mb-2 uppercase tracking-wide">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Status Indicator */}
              <div className="flex items-center gap-1.5 mt-4 pt-4 border-t border-slate-900">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">certified execution</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
