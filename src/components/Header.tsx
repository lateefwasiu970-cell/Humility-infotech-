import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { OFFICE_CONTACTS } from '../data';

interface HeaderProps {
  onOpenQuote: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Header({ onOpenQuote, activeSection, setActiveSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Live section highlighting
      const sections = ['home', 'about', 'services', 'why-choose-us', 'portfolio', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setActiveSection]);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const menuItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Portfolio', id: 'portfolio' },
    { label: 'FAQ', id: 'faq' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-900/95 backdrop-blur-md border-b border-slate-800/80 shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Custom Technological "H" Logo */}
          <div 
            onClick={() => scrollToSection('home')} 
            className="flex items-center gap-3 cursor-pointer group"
            id="header-logo"
          >
            <div className="relative w-10 h-10 flex items-center justify-center bg-gradient-to-tr from-blue-700 to-blue-500 rounded-lg shadow-md overflow-hidden group-hover:scale-105 transition-transform duration-300">
              {/* Backing Technology Circuit Grid */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:6px_6px]" />
              
              {/* Modern geometric H with tech node lines */}
              <svg className="w-6 h-6 text-white relative z-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Left vertical bar */}
                <path d="M6 5C6 4.44772 6.44772 4 7 4C7.55228 4 8 4.44772 8 5V19C8 19.5523 7.55228 20 7 20C6.44772 20 6 19.5523 6 19V5Z" fill="currentColor" />
                {/* Right vertical bar */}
                <path d="M16 5C16 4.44772 16.4477 4 17 4C17.5523 4 18 4.44772 18 5V19C18 19.5523 17.5523 20 17 20C16.4477 20 16 19.5523 16 19V5Z" fill="currentColor" />
                {/* Tech bar horizontal with central circular node */}
                <path d="M8 11H16V13H8V11Z" fill="currentColor" />
                {/* Central digital circuit nodes */}
                <circle cx="12" cy="12" r="2.5" fill="#F59E0B" stroke="#0F172A" strokeWidth="1" />
                <circle cx="7" cy="8" r="1.2" fill="#F59E0B" />
                <circle cx="17" cy="16" r="1.2" fill="#F59E0B" />
              </svg>
            </div>
            
            <div className="flex flex-col">
              <span className="text-white font-bold text-lg tracking-wider font-sans group-hover:text-blue-400 transition-colors duration-200">
                HUMILITY
              </span>
              <span className="text-[10px] text-amber-500 tracking-[0.25em] font-mono leading-none -mt-1 font-semibold">
                INFOTECH
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1" id="desktop-nav">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${
                  activeSection === item.id
                    ? 'text-blue-400 bg-blue-500/10'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Call To Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              id="cta-whatsapp-header"
              href={`https://wa.me/234${OFFICE_CONTACTS.whatsappNumber.slice(1)}?text=${encodeURIComponent(OFFICE_CONTACTS.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-white bg-emerald-600/10 border border-emerald-500/30 hover:bg-emerald-600/20 transition-all duration-200"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400/20" />
              <span>WhatsApp Chat</span>
            </a>
            
            <button
              id="btn-quote-header"
              onClick={onOpenQuote}
              className="flex items-center gap-1 px-4.5 py-1.5 rounded-full text-xs font-semibold text-slate-900 bg-amber-500 hover:bg-amber-400 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <span>Request Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile hamburger menu trigger */}
          <div className="md:hidden flex items-center gap-2">
            <button
              id="mobile-quote-trigger"
              onClick={onOpenQuote}
              className="px-3 py-1.5 text-xs font-bold text-slate-900 bg-amber-500 rounded-md hover:bg-amber-400"
            >
              Quote
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer"
        className={`fixed inset-0 top-[60px] bg-slate-950/98 backdrop-blur-lg z-40 transition-transform duration-300 md:hidden flex flex-col justify-between p-6 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="space-y-4">
          <p className="text-xs font-mono tracking-wider text-slate-500 uppercase">Navigation Menu</p>
          <div className="grid grid-cols-1 gap-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => scrollToSection(item.id)}
                className={`py-3 px-4 rounded-lg text-left text-base font-semibold border ${
                  activeSection === item.id
                    ? 'text-blue-400 bg-blue-500/10 border-blue-500/20'
                    : 'text-slate-300 border-transparent hover:bg-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 pt-6 border-t border-slate-800">
          <button
            id="mobile-quote-drawer"
            onClick={() => {
              setIsOpen(false);
              onOpenQuote();
            }}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold text-slate-900 bg-amber-500 hover:bg-amber-400 transition-colors"
          >
            <span>Request a Custom Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-2 gap-3">
            <a
              id="mobile-call-drawer"
              href={`tel:${OFFICE_CONTACTS.primaryPhone}`}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold text-white bg-slate-900 border border-slate-800 hover:bg-slate-800"
            >
              <Phone className="w-4 h-4 text-blue-400" />
              <span>Call Us</span>
            </a>
            <a
              id="mobile-whatsapp-drawer"
              href={`https://wa.me/234${OFFICE_CONTACTS.whatsappNumber.slice(1)}?text=${encodeURIComponent(OFFICE_CONTACTS.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold text-white bg-emerald-600/20 border border-emerald-500/30 hover:bg-emerald-600/30"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
