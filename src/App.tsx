import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Portfolio from './components/Portfolio';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import QuoteModal from './components/QuoteModal';
import WhatsAppFloating from './components/WhatsAppFloating';
import { OFFICE_CONTACTS } from './data';
import { Cpu, Heart, MapPin, Mail, Phone, Calendar, MessageSquare, ArrowUp } from 'lucide-react';

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [activeSection, setActiveSection] = useState('home');

  const handleOpenQuote = (serviceId?: string) => {
    setPreselectedService(serviceId);
    setIsQuoteOpen(true);
  };

  const handleCloseQuote = () => {
    setIsQuoteOpen(false);
    setPreselectedService(undefined);
  };

  const handleScrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth'
      });
      setActiveSection('contact');
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setActiveSection('home');
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 font-sans antialiased selection:bg-blue-500 selection:text-white overflow-x-hidden">
      
      {/* Sticky Header Navigation bar */}
      <Header 
        onOpenQuote={() => handleOpenQuote()} 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
      />

      {/* Main Sections flow */}
      <main>
        
        {/* HERO SECTION */}
        <Hero 
          onOpenQuote={() => handleOpenQuote()} 
          onScrollToContact={handleScrollToContact} 
        />

        {/* ABOUT US SECTION */}
        <About />

        {/* SERVICES SECTION */}
        <Services onOpenQuote={(id) => handleOpenQuote(id)} />

        {/* STATS COUNT COUNTERS */}
        <Stats />

        {/* WHY CHOOSE US SECTIONS */}
        <WhyChooseUs />

        {/* PORTFOLIO WORK DESIGN GALLERY */}
        <Portfolio />

        {/* CLIENT FEEDBACK TESTIMONIALS */}
        <Testimonials />

        {/* HELP ACCORDION DESK FAQS */}
        <FAQ />

        {/* INTERACTIVE GEOGRAPHIC CONTACTS SECTION */}
        <Contact />

      </main>

      {/* PROFESSIONAL FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8 text-left text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-900">
            
            {/* Box 1: Brand description, slogan & logos */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 flex items-center justify-center bg-blue-600 rounded-lg">
                  {/* Miniature brand H vector */}
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 5h3v14H5zm11 0h3v14h-3zm-8 6h8v2H8z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-white tracking-widest font-sans">HUMILITY INFOTECH</p>
                  <p className="text-[9px] text-amber-500 tracking-[0.2em] font-mono leading-none -mt-1 uppercase">technology solutions</p>
                </div>
              </div>

              <p className="text-slate-400 leading-relaxed text-xs">
                We design scalable responsive websites, perform complex electronics laptop motherboard level repairs, assemble social media assets, and produce cinema promotional ads. Dedicated to customer integrity.
              </p>

              {/* Verified Badge */}
              <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span>Oyo State Registered Brand</span>
              </div>
            </div>

            {/* Box 2: Core divisions shortcut links */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-white font-bold uppercase tracking-wider text-xs">Our Divisions</h4>
              <ul className="space-y-2.5 text-slate-400">
                <li>
                  <button 
                    onClick={() => {
                      const el = document.getElementById('services');
                      if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
                    }} 
                    className="hover:text-blue-400 transition-colors"
                  >
                    Computer Engineering
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => {
                      const el = document.getElementById('services');
                      if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
                    }} 
                    className="hover:text-blue-400 transition-colors"
                  >
                    Graphics Design
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => {
                      const el = document.getElementById('services');
                      if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
                    }} 
                    className="hover:text-blue-400 transition-colors"
                  >
                    Web Development
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => {
                      const el = document.getElementById('services');
                      if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
                    }} 
                    className="hover:text-blue-400 transition-colors"
                  >
                    Video Editing Advert Reels
                  </button>
                </li>
              </ul>
            </div>

            {/* Box 3: Contact quick review coordinates */}
            <div className="lg:col-span-5 space-y-4">
              <h4 className="text-white font-bold uppercase tracking-wider text-xs">Oyo State Channels</h4>
              <div className="space-y-3.5 text-slate-400 text-xs text-left">
                
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <p className="leading-snug">
                    <strong className="text-slate-300">HQ:</strong> {OFFICE_CONTACTS.office1.address}
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <p className="leading-snug">
                    <strong className="text-slate-300">Branch:</strong> {OFFICE_CONTACTS.office2.address}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-900">
                  <a href={`tel:${OFFICE_CONTACTS.primaryPhone}`} className="flex items-center gap-1.5 hover:text-white text-slate-400">
                    <Phone className="w-3.5 h-3.5 text-blue-400" />
                    <span>09020640937 (HQ)</span>
                  </a>
                  <a href={`mailto:${OFFICE_CONTACTS.email}`} className="flex items-center gap-1.5 hover:text-white text-slate-400">
                    <Mail className="w-3.5 h-3.5 text-blue-400" />
                    <span>{OFFICE_CONTACTS.email}</span>
                  </a>
                </div>

              </div>
            </div>

          </div>

          {/* Sub block: Copyright information and Scroll Up button */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-slate-500 text-xs text-left sm:text-center w-full sm:w-auto">
              <p>© {new Date().getFullYear()} Humility Infotech. All Rights Reserved.</p>
              <p className="mt-1 text-[11px] text-slate-650 flex flex-wrap items-center gap-1">
                <span>Designed with absolute professionalism and corporate integrity for Oyo State expansion.</span>
              </p>
            </div>

            {/* Scroll back to top bubble */}
            <button
              id="btn-scroll-top-footer"
              onClick={handleScrollToTop}
              className="p-3 bg-slate-900 hover:bg-slate-800 border border-slate-850 rounded-xl hover:text-white transition-all text-slate-400 flex items-center justify-center cursor-pointer active:scale-95 group shrink-0"
              aria-label="Scroll Back to Top"
            >
              <span className="text-xs font-semibold mr-1.5 hidden group-hover:inline transition-opacity duration-200 uppercase font-mono">top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </footer>

      {/* COST INTERACTIVE ESTIMATION DIALOG */}
      <QuoteModal 
        isOpen={isQuoteOpen} 
        onClose={handleCloseQuote} 
        preselectedServiceId={preselectedService} 
      />

      {/* FLOAT CHAT OVERLAY */}
      <WhatsAppFloating />

    </div>
  );
}
