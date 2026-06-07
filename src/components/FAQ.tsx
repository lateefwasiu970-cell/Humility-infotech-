import React, { useState } from 'react';
import { FAQS, OFFICE_CONTACTS } from '../data';
import { Search, ChevronDown, ChevronUp, MessageSquare, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq-1');

  // Find unique categories
  const categories = ['All', 'General', 'Computer Engineering', 'Web Development', 'Graphics Design'];

  const filteredFaqs = FAQS.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFaq = (id: string) => {
    if (expandedFaqId === id) {
      setExpandedFaqId(null);
    } else {
      setExpandedFaqId(id);
    }
  };

  return (
    <section id="faq" className="py-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-blue-500 mb-2">Help Desk</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-sm">
            Quickly find answers regarding custom hardware repair schedules, flyer formats, web development periods, and client support agreements.
          </p>
        </div>

        {/* Search Bar / Filter Panel */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute top-3.5 left-4 w-5 h-5 text-slate-500" />
            <input
              type="text"
              id="faq-search"
              placeholder="Search through answers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-950 text-white rounded-xl border border-slate-800 focus:border-blue-500 focus:outline-none text-sm placeholder:text-slate-500 transition-colors"
            />
          </div>

          {/* Mini Categories Chips Selector */}
          <div className="flex flex-wrap gap-1.5 justify-center">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`py-1.5 px-3.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-blue-500/10 border-blue-500/40 text-blue-400'
                    : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQs Drawer Grid Accordion */}
        <div className="space-y-4 text-left">
          {filteredFaqs.map((faq) => {
            const isExpanded = expandedFaqId === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className="bg-slate-950/60 border border-slate-850 hover:border-slate-800 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base font-bold text-white pr-2">
                      {faq.question}
                    </span>
                  </div>
                  <div>
                    {isExpanded ? (
                      <ChevronDown className="w-5 h-5 text-amber-500 rotate-180 transform transition-transform duration-200" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-500 transition-transform duration-200" />
                    )}
                  </div>
                </button>

                {/* Answer body drop area with CSS heights or simple conditional lists */}
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isExpanded ? 'max-h-[350px] border-t border-slate-900' : 'max-h-0'
                  }`}
                >
                  <div className="p-5 bg-slate-950/40 text-slate-300 text-xs sm:text-sm leading-relaxed space-y-3">
                    <p>{faq.answer}</p>
                    <div className="flex items-center gap-1.5 pt-2 text-[11px] text-slate-500 font-mono">
                      <span>Category:</span>
                      <span className="px-1.5 py-0.5 bg-slate-900 border border-slate-850 rounded text-slate-400">
                        {faq.category}
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}

          {/* Empty search matches fallbacks */}
          {filteredFaqs.length === 0 && (
            <div className="text-center py-10 border border-slate-800 rounded-2xl bg-slate-950/20">
              <p className="text-slate-400 text-sm">No FAQ matched your keywords. Try checking with simplified search labels.</p>
              <a
                href={`mailto:${OFFICE_CONTACTS.email}`}
                className="inline-flex items-center gap-1.5 py-2 px-4 bg-slate-900 text-xs font-semibold text-white border border-slate-800 rounded-lg mt-4 hover:bg-slate-800"
              >
                Send Us Email Query
              </a>
            </div>
          )}
        </div>

        {/* Bottom CTA for custom questions */}
        <div className="mt-12 p-6 rounded-2xl bg-[#1E293B]/20 border border-slate-800 text-center">
          <p className="text-white text-sm font-bold">Have a specific question not addressed in this list?</p>
          <p className="text-slate-400 text-xs mt-1 mb-4">Our general helpdesk responds in under 2 hours during normal business working hours.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              id="faq-whatsapp-btn"
              href={`https://wa.me/234${OFFICE_CONTACTS.whatsappNumber.slice(1)}?text=${encodeURIComponent('Hello Humility Infotech, I have a specific question not addressed in your FAQ which is: ')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold shadow-md"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current/10" />
              <span>Ask on WhatsApp</span>
            </a>
            <a
              id="faq-phone-btn"
              href={`tel:${OFFICE_CONTACTS.primaryPhone}`}
              className="inline-flex items-center gap-1 px-4 py-2 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-white rounded-lg text-xs font-bold"
            >
              <span>Call 09020640937</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
