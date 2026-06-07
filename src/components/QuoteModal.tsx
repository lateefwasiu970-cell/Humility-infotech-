import React, { useState, useEffect } from 'react';
import { X, Check, Calculator, MessageSquare, Mail, HelpCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { OFFICE_CONTACTS } from '../data';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
}

export default function QuoteModal({ isOpen, onClose, preselectedServiceId }: QuoteModalProps) {
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<'web' | 'engineering' | 'graphics' | 'video'>('web');
  const [scopeOptions, setScopeOptions] = useState<string[]>([]);
  const [clientDetails, setClientDetails] = useState({
    name: '',
    phone: '',
    details: ''
  });

  // Reset steps and category when preselection changes
  useEffect(() => {
    if (preselectedServiceId) {
      if (preselectedServiceId === 'computer-engineering') setSelectedCategory('engineering');
      else if (preselectedServiceId === 'website-development') setSelectedCategory('web');
      else if (preselectedServiceId === 'graphics-design') setSelectedCategory('graphics');
      else if (preselectedServiceId === 'video-editing') setSelectedCategory('video');
      setStep(2); // Jump directly to scope details
    }
  }, [preselectedServiceId, isOpen]);

  if (!isOpen) return null;

  // Pricing matrix
  const categoriesDefinition = {
    web: {
      title: 'Website Design & Development',
      basePrice: '₦50,000',
      options: [
        { label: 'Basic Landing Page (3-5 days)', value: 'basic-landing', addedCost: 0 },
        { label: 'Modern Business Static Site', value: 'business-corp', addedCost: 35000 },
        { label: 'High-end Portfolio (with motion)', value: 'portfolio-motion', addedCost: 20000 },
        { label: 'Robust E-Commerce Shop', value: 'ecommerce', addedCost: 80000 },
        { label: 'Add Domain Registration & Hosting', value: 'hosting', addedCost: 25000 }
      ]
    },
    engineering: {
      title: 'Computer Engineering & Repairs',
      basePrice: '₦5,000',
      options: [
        { label: 'General Software Formatting / OS Clean install', value: 'os-install', addedCost: 5000 },
        { label: 'Diagnostic assessment / Motherboard debug', value: 'diagnostics', addedCost: 0 },
        { label: 'Hardware swap (Sluggish HDD to 2.5/NVMe SSD)', value: 'ssd-swap', addedCost: 15000 },
        { label: 'RAM expansion (Speed boost)', value: 'ram-expand', addedCost: 10000 },
        { label: 'Complete Physical dusting / Thermal paste swap', value: 'dusting-service', addedCost: 4000 }
      ]
    },
    graphics: {
      title: 'Graphics Design & Branding',
      basePrice: '₦8,000',
      options: [
        { label: 'Memorable Corporate Logo (with source files)', value: 'corporate-logo', addedCost: 12000 },
        { label: 'Premium Event Flyers / Social Media kit', value: 'flyer-pack', addedCost: 0 },
        { label: 'Business Card layout / Letterhead system', value: 'card-stationary', addedCost: 7000 },
        { label: 'Broadsheet Brochure / Handbook compilation', value: 'brochure-graphics', addedCost: 22000 }
      ]
    },
    video: {
      title: 'Professional Video Editing Services',
      basePrice: '₦15,000',
      options: [
        { label: 'Short Cinematic Instagram Ad (30-60 secs)', value: 'cinematic-reel', addedCost: 0 },
        { label: 'Corporate Promotion Video (with voiceovers & edits)', value: 'corp-ad', addedCost: 30000 },
        { label: 'Engaging YouTube Episode formatting', value: 'youtube-formatting', addedCost: 10000 },
        { label: 'Dynamic Intro / Motion design titles', value: 'intro-motion', addedCost: 15000 }
      ]
    }
  };

  const handleToggleOption = (value: string) => {
    setScopeOptions(prev => 
      prev.includes(value) ? prev.filter(x => x !== value) : [...prev, value]
    );
  };

  const calculateEstimateRange = () => {
    const current = categoriesDefinition[selectedCategory];
    let minBudget = parseInt(current.basePrice.replace(/[^\d]/g, ''), 10);
    
    // Add additional options cost
    scopeOptions.forEach(optVal => {
      const optionDetails = current.options.find(o => o.value === optVal);
      if (optionDetails) {
        minBudget += optionDetails.addedCost;
      }
    });

    // formatted strings
    const minString = `₦${minBudget.toLocaleString()}`;
    const maxString = `₦${Math.floor(minBudget * 1.25).toLocaleString()}`;
    return { minString, maxString, numericalValue: minBudget };
  };

  const { minString, maxString } = calculateEstimateRange();

  // Create WhatsApp pre-filled block message with specifications
  const getWhatsAppSubmitUrl = () => {
    const activeCatData = categoriesDefinition[selectedCategory];
    const chosenOptionsLabels = scopeOptions.map(val => {
      const found = activeCatData.options.find(o => o.value === val);
      return found ? `• ${found.label}` : '';
    }).filter(Boolean).join('\n');

    const rawMessage = `Hello Humility Infotech, I just calculated my project budget online!\n\n` +
      `👤 Client Name: ${clientDetails.name || 'Interested Client'}\n` +
      `📞 Contact Phone: ${clientDetails.phone || 'Provided On-chat'}\n` +
      `🏷️ Division Chosen: ${activeCatData.title}\n` +
      `📊 Estimated Budget: ${minString} - ${maxString}\n\n` +
      (chosenOptionsLabels ? `📋 Configured Milestones:\n${chosenOptionsLabels}\n\n` : '') +
      (clientDetails.details ? `📝 Explanatory Details:\n"${clientDetails.details}"\n\n` : '') +
      `Please let me know how we can initiate this project soon!`;

    return `https://wa.me/234${OFFICE_CONTACTS.whatsappNumber.slice(1)}?text=${encodeURIComponent(rawMessage)}`;
  };

  const handleNextStep = () => {
    if (step === 2 && !clientDetails.name) {
      alert('Please fill out your name to help us custom-address your quotation.');
      return;
    }
    setStep(prev => prev + 1);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div 
        id="quote-modal-card"
        className="bg-[#0F172A] border border-slate-800 rounded-3xl max-w-xl w-full relative shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Banner header logo */}
        <div className="p-5 bg-slate-950 border-b border-slate-850 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-amber-500 animate-pulse" />
            <span className="text-sm font-bold text-white uppercase tracking-wider font-sans">
              Humility Tech Cost Estimator
            </span>
          </div>

          <button
            id="close-quote-modal"
            onClick={onClose}
            className="p-1 px-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-850"
            aria-label="Close Estimator Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="h-1 bg-slate-900 w-full flex">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-amber-500 transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        <div className="p-6 overflow-y-auto flex-1 text-left space-y-6">
          
          {/* STEP 1: Select Category */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-black text-white">1. Select Division Area</h3>
                <p className="text-xs text-slate-400 mt-0.5">Which category of tech or creative services does your work fall under?</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {(Object.keys(categoriesDefinition) as Array<keyof typeof categoriesDefinition>).map((key) => {
                  const item = categoriesDefinition[key];
                  const isSelected = selectedCategory === key;
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        setSelectedCategory(key);
                        setScopeOptions([]); // Clear sub choices
                      }}
                      className={`p-4 rounded-xl text-left border transition-all ${
                        isSelected
                          ? 'bg-blue-600/10 border-blue-500 text-white font-bold'
                          : 'bg-slate-950/70 border-slate-850 text-slate-350 hover:bg-slate-900/60'
                      }`}
                    >
                      <p className="text-xs font-semibold uppercase tracking-wider text-amber-500">{key === 'web' ? 'Design/Code' : key}</p>
                      <p className="text-sm text-white mt-1 leading-snug">{item.title}</p>
                      <p className="text-[11px] text-slate-405 mt-2">Starts from {item.basePrice}</p>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full flex items-center justify-center gap-1.5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition"
              >
                <span>Continue to Specifications</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* STEP 2: Configure Scopes & Client details */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-lg font-black text-white">2. Specifications & Contact</h3>
                <p className="text-xs text-slate-400 mt-0.5">Customize your deliverables for: {categoriesDefinition[selectedCategory].title}</p>
              </div>

              {/* Scope Options choices */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Sub-features (Optional additions):</p>
                <div className="space-y-2">
                  {categoriesDefinition[selectedCategory].options.map((opt) => {
                    const isSelected = scopeOptions.includes(opt.value);
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleToggleOption(opt.value)}
                        className={`w-full p-3 rounded-lg border text-left text-xs sm:text-sm flex items-center justify-between transition ${
                          isSelected
                            ? 'bg-blue-950/40 border-blue-500/40 text-blue-400 font-medium'
                            : 'bg-slate-950 border-slate-855 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`p-0.5 rounded border ${isSelected ? 'bg-blue-500 text-white border-blue-500' : 'bg-transparent border-slate-700'}`}>
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <span>{opt.label}</span>
                        </div>
                        {opt.addedCost > 0 && (
                          <span className="text-slate-400 font-mono text-xs">+{opt.addedCost.toLocaleString()} ₦</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Form entries */}
              <div className="space-y-3.5 pt-4 border-t border-slate-900">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Your Contact Details:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="quote-name" className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Your Name *</label>
                    <input
                      type="text"
                      id="quote-name"
                      required
                      value={clientDetails.name}
                      onChange={(e) => setClientDetails(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g. Segun Ibrahim"
                      className="w-full px-3 py-2 bg-slate-950 text-white border border-slate-850 rounded-xl text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="quote-phone" className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      id="quote-phone"
                      value={clientDetails.phone}
                      onChange={(e) => setClientDetails(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="e.g. 09020640937"
                      className="w-full px-3 py-2 bg-slate-950 text-white border border-slate-850 rounded-xl text-xs sm:text-sm focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="quote-details" className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Additional details or instructions</label>
                  <textarea
                    id="quote-details"
                    rows={2}
                    value={clientDetails.details}
                    onChange={(e) => setClientDetails(prev => ({ ...prev, details: e.target.value }))}
                    placeholder="Describe specific design goals, repair deadlines, hardware swap sizes, etc."
                    className="w-full px-3 py-2 bg-slate-950 text-white border border-slate-850 rounded-xl text-xs resize-none focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 bg-slate-950 border border-slate-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1 hover:bg-slate-900"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="flex-1 py-3 bg-amber-500 hover:bg-amber-400 text-slate-900 rounded-xl text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>Analyse Calculated Estimate</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* STEP 3: View Pricing Breakdown */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center space-y-2 py-2">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center mx-auto border border-blue-500/20">
                  <Calculator className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white leading-tight">Your Custom Estimate Summary</h3>
                <p className="text-slate-450 text-xs text-slate-400">Calculated based on Humility Infotech baseline local rates.</p>
              </div>

              {/* Budget Display Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-tr from-slate-950 to-slate-900 border border-slate-850 text-center space-y-1">
                <p className="text-slate-500 text-[10px] font-mono uppercase tracking-widest leading-none">Suggested Budget Range</p>
                <p className="text-3xl sm:text-4xl font-black text-amber-500 tracking-tight leading-none py-2 font-mono">
                  {minString} <span className="text-slate-400 text-sm font-normal">to</span> {maxString}
                </p>
                <p className="text-slate-400 text-[11px]">
                  Estimated development/delivery cycle: <strong>4 - 10 working days</strong>.
                </p>
              </div>

              {/* Diagnostic values list */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 text-xs space-y-2">
                <div className="flex justify-between border-b border-slate-900 pb-2">
                  <span className="text-slate-500 uppercase tracking-widest font-semibold text-[10px]">Configured Items</span>
                  <span className="text-slate-500 uppercase tracking-widest font-semibold text-[10px]">Estimated Additions</span>
                </div>
                <div className="flex justify-between text-slate-200">
                  <span>{categoriesDefinition[selectedCategory].title} (Base)</span>
                  <span>{categoriesDefinition[selectedCategory].basePrice}</span>
                </div>
                {scopeOptions.map((optVal) => {
                  const option = categoriesDefinition[selectedCategory].options.find(o => o.value === optVal);
                  if (!option) return null;
                  return (
                    <div key={optVal} className="flex justify-between text-slate-350 italic">
                      <span>+ {option.label}</span>
                      <span>₦{option.addedCost.toLocaleString()}</span>
                    </div>
                  );
                })}
              </div>

              {/* WhatsApp direct delivery CTAs */}
              <div className="space-y-3.5">
                <p className="text-xs text-slate-400 text-center">
                  ⚠️ This estimate is a preliminary guide. Press below to send this structured roadmap request directly to our team via WhatsApp to lock down final contract details!
                </p>

                <div className="flex flex-col gap-2">
                  <a
                    id="submit-quote-whatsapp"
                    href={getWhatsAppSubmitUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-center text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg"
                  >
                    <MessageSquare className="w-5 h-5 text-white fill-current/10" />
                    <span>Submit roadmap inquiry on WhatsApp</span>
                  </a>

                  <a
                    id="submit-quote-email"
                    href={`mailto:${OFFICE_CONTACTS.email}?subject=Custom service quote for ${categoriesDefinition[selectedCategory].title}&body=${encodeURIComponent(`Client Name: ${clientDetails.name}\nPhone: ${clientDetails.phone}\nEstimated Budget: ${minString} - ${maxString}\nDetails: ${clientDetails.details}`)}`}
                    className="w-full py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-805 text-white text-xs font-semibold text-center rounded-xl flex items-center justify-center gap-1"
                  >
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span>Or submit via Email</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setScopeOptions([]);
                  }}
                  className="w-full text-center text-[11px] text-blue-400 hover:underline hover:text-blue-300 block"
                >
                  Restart Budget Estimator
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
