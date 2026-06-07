import React, { useState } from 'react';
import { Cpu, Code, Palette, Video, Check, ArrowRight, MessageSquare, Info } from 'lucide-react';
import { SERVICES, OFFICE_CONTACTS } from '../data';

interface ServicesProps {
  onOpenQuote: (preselectedServiceId?: string) => void;
}

export default function Services({ onOpenQuote }: ServicesProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Map icon names dynamically
  const getIcon = (name: string, colorClass: string) => {
    switch (name) {
      case 'Cpu':
        return <Cpu className={`w-6 h-6 ${colorClass}`} />;
      case 'Code':
        return <Code className={`w-6 h-6 ${colorClass}`} />;
      case 'Palette':
        return <Palette className={`w-6 h-6 ${colorClass}`} />;
      case 'Video':
        return <Video className={`w-6 h-6 ${colorClass}`} />;
      default:
        return <Code className={`w-6 h-6 ${colorClass}`} />;
    }
  };

  const getBorderColor = (id: string, isHovered: boolean) => {
    if (!isHovered) return 'border-slate-800/80';
    switch (id) {
      case 'computer-engineering': return 'border-amber-500/50 shadow-amber-500/5';
      case 'website-development': return 'border-blue-500/50 shadow-blue-500/5';
      case 'graphics-design': return 'border-purple-500/50 shadow-purple-500/5';
      case 'video-editing': return 'border-emerald-500/50 shadow-emerald-500/5';
      default: return 'border-blue-500/50 shadow-blue-500/5';
    }
  };

  const getBadgeColor = (id: string) => {
    switch (id) {
      case 'computer-engineering': return 'bg-amber-500/10 text-amber-500';
      case 'website-development': return 'bg-blue-500/10 text-blue-500';
      case 'graphics-design': return 'bg-purple-500/10 text-purple-400';
      case 'video-editing': return 'bg-emerald-500/10 text-emerald-500';
      default: return 'bg-blue-500/10 text-blue-500';
    }
  };

  return (
    <section id="services" className="py-24 bg-[#0F172A] relative overflow-hidden">
      {/* Background aesthetics */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-blue-500 mb-2">Our Solutions</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Professional & Reliable Services
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            We provide structured hardware diagnostic repairs and corporate visual design elements. 
            Choose our specialized divisions built for digital acceleration.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {SERVICES.map((service, idx) => {
            const isHovered = hoveredIndex === idx;
            const isActive = activeIndex === idx;
            
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className={`p-6 rounded-2xl bg-slate-900/40 border transition-all duration-300 flex flex-col justify-between group ${getBorderColor(service.id, isHovered)} hover:bg-slate-900/80 shadow-xl backdrop-blur-sm`}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`p-3 rounded-xl ${getBadgeColor(service.id)}`}>
                      {getIcon(service.iconName, '')}
                    </div>
                    <span className={`text-[10px] font-mono uppercase tracking-widest font-semibold px-2 py-1 rounded ${getBadgeColor(service.id)}`}>
                      {service.id.replace('-', ' ')}
                    </span>
                  </div>

                  {/* Title & Core short desc */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  {/* Expandable Details Trigger button or details area directly */}
                  <div className="border-t border-slate-800/80 pt-5 mt-5">
                    <p className="text-xs font-semibold tracking-wider uppercase text-slate-400 mb-3 flex items-center gap-1">
                      <Info className="w-3.5 h-3.5 text-blue-400" />
                      <span>Features & Sub-services:</span>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left mb-6">
                      {service.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-1.5 text-xs text-slate-300">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Button Actions */}
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-slate-800/80 mt-auto">
                  <button
                    onClick={() => onOpenQuote(service.id)}
                    className="w-full sm:w-auto flex-1 flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-900 bg-amber-500 hover:bg-amber-400 active:scale-95 transition-all cursor-pointer"
                  >
                    <span>Get Cost Estimate</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={`https://wa.me/234${OFFICE_CONTACTS.whatsappNumber.slice(1)}?text=${encodeURIComponent(`Hello Humility Infotech, I am interested in your ${service.title} services and would like more details.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex-none flex items-center justify-center gap-1 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-200 bg-slate-950 border border-slate-800 hover:bg-slate-850 hover:text-white transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                    <span>WhatsApp</span>
                  </a>
                </div>

              </div>
            );
          })}
        </div>

        {/* Global callout to estimator */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-950 to-slate-900 border border-blue-900/40 text-center max-w-3xl mx-auto">
          <p className="text-white text-sm font-semibold mb-3">
            🎯 Not sure about pricing layouts? Try our custom Interactive Budget Estimator!
          </p>
          <button
            onClick={() => onOpenQuote()}
            className="inline-flex items-center gap-1.5 py-2 px-5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
          >
            <span>LAUNCH SPECIFICATION ESTIMATOR</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
