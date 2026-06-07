import React, { useState, useEffect } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { OFFICE_CONTACTS } from '../data';

export default function WhatsAppFloating() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltips automatically after 4 seconds to prompt conversion, but let them close it
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5 pointer-events-none">
      
      {/* Dynamic Pop-up Consultation bubble */}
      {showTooltip && (
        <div className="relative bg-slate-900 border border-slate-800 p-3.5 rounded-2xl shadow-2xl max-w-xs text-left flex items-start gap-3 pointer-events-auto animate-bounce">
          <div className="relative shrink-0 mt-1">
            <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <div className="w-8 h-8 rounded-full bg-emerald-600/10 flex items-center justify-center text-emerald-400 font-bold text-xs uppercase">
              HI
            </div>
          </div>
          
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 font-mono tracking-wider uppercase">Humility Digital Agent</span>
              <button
                id="close-whatsapp-bubble-icon"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowTooltip(false);
                }}
                className="text-slate-500 hover:text-white"
                aria-label="Close Whatsapp Chat bubble"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-200 font-medium leading-relaxed">
              Hello! Interested in our repairs or website designs? Ask me anything on WhatsApp!
            </p>
          </div>
        </div>
      )}

      {/* Floating Button with Green Pulsing Nodes */}
      <a
        id="whatsapp-floating-anch"
        href={`https://wa.me/234${OFFICE_CONTACTS.whatsappNumber.slice(1)}?text=${encodeURIComponent(OFFICE_CONTACTS.whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-emerald-550 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all relative pointer-events-auto group cursor-pointer"
        aria-label="Chat on WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
      >
        {/* Pulsing visual nodes */}
        <span className="absolute inset-0 w-full h-full rounded-full bg-emerald-500/25 animate-ping opacity-75 group-hover:animate-none" />
        
        {/* Green Online Dot */}
        <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-slate-900" />

        <MessageSquare className="w-7 h-7 text-white fill-current/10 relative z-10" />
      </a>

    </div>
  );
}
