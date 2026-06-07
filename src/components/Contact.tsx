import React, { useState } from 'react';
import { OFFICE_CONTACTS } from '../data';
import { Phone, Mail, MapPin, Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Web Development',
    message: ''
  });

  const [activeMap, setActiveMap] = useState<'ibadan' | 'ogbomosho'>('ibadan');
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      setFormState('error');
      return;
    }

    setFormState('submitting');
    setTimeout(() => {
      setFormState('success');
      // Format custom quote or message for whatsapp reference optionally
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'Web Development',
      message: ''
    });
    setFormState('idle');
  };

  // Maps coordinates strings for iframe embed (Nigeria specific locales)
  const mapsEmbedUrls = {
    ibadan: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15822.381395982855!2d4.004467!3d7.4546522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1039f2868ef61633%3A0xe5ebd418f45a60bd!2sOlodo%2C%20Ibadan%20200115%2C%20Oyo!5e0!3m2!1sen!2sng!4v1717758362000!5m2!1sen!2sng',
    ogbomosho: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15796.819385982855!2d4.244467!3d8.1546522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10370d02b8ef6163%3A0xe5ebd418f45a60bd!2sOgbomosho%20210101%2C%20Oyo!5e0!3m2!1sen!2sng!4v1717758362001!5m2!1sen!2sng'
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-blue-500 mb-2">Connect With Us</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Start Your Next Tech Milestones
          </h2>
          <p className="text-slate-400 text-sm">
            Visit our physical Oyo State repair and design hubs, place a direct call, layout WhatsApp messages, or submit our official contact form.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left panel: Info cards */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <h3 className="text-lg font-extrabold text-white uppercase tracking-wider mb-2">
              Humility Infotech Directory
            </h3>

            {/* Clickable phone numbers */}
            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-850 hover:border-slate-800 transition-colors space-y-3">
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">General Direct Lines</p>
              <div className="space-y-4">
                <a
                  href={`tel:${OFFICE_CONTACTS.primaryPhone}`}
                  id="link-call-primary"
                  className="flex items-center gap-4 text-white hover:text-blue-400 transition-colors group"
                >
                  <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold">{OFFICE_CONTACTS.primaryPhone}</p>
                    <p className="text-[10px] text-slate-400 font-mono">Primary Call / WhatsApp Line</p>
                  </div>
                </a>

                <a
                  href={`tel:${OFFICE_CONTACTS.secondaryPhone}`}
                  id="link-call-secondary"
                  className="flex items-center gap-4 text-white hover:text-blue-400 transition-colors group"
                >
                  <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold">{OFFICE_CONTACTS.secondaryPhone}</p>
                    <p className="text-[10px] text-slate-400 font-mono">Secondary Support Line</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Clickable email address */}
            <a
              id="link-email-direct"
              href={`mailto:${OFFICE_CONTACTS.email}`}
              className="block p-5 rounded-2xl bg-slate-950/60 border border-slate-850 hover:border-blue-500/30 transition-all text-left space-y-3 group"
            >
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest leading-none">Email Coordinates (Inquiries)</p>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-white group-hover:text-blue-400 transition-colors">{OFFICE_CONTACTS.email}</p>
                  <p className="text-[10px] text-slate-400 font-mono">{OFFICE_CONTACTS.email}</p>
                </div>
              </div>
            </a>

            {/* Structured dual office addresses cards */}
            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-850 text-left space-y-4">
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">Our Physical Workspaces</p>
              
              {/* Office 1 */}
              <div className="flex items-start gap-3.5 border-b border-slate-900 pb-3">
                <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">{OFFICE_CONTACTS.office1.tagline}</h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {OFFICE_CONTACTS.office1.address}
                  </p>
                </div>
              </div>

              {/* Office 2 */}
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">{OFFICE_CONTACTS.office2.tagline}</h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {OFFICE_CONTACTS.office2.address}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right panel: Contact Form container */}
          <div className="lg:col-span-7 bg-[#1E293B]/30 border border-slate-800 p-6 sm:p-8 rounded-3xl text-left backdrop-blur-sm">
            <h3 className="text-lg font-extrabold text-white uppercase tracking-wider mb-2">
              Send Direct Message
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mb-6">
              Fill out this official inquiry form to lodge your repair project or digital design services requirements.
            </p>

            {formState === 'success' ? (
              <div className="p-6 rounded-2xl bg-emerald-600/10 border border-emerald-500/20 text-center space-y-4 py-12" id="contact-success-msg">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="text-lg font-bold text-white">Your Message Has Been Transmitted!</h4>
                <p className="text-slate-300 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                  Excellent! Humility Tech team has successfully logged your details. We will contact you via email or phone within the next 2 hours.
                </p>
                <div className="flex flex-col sm:flex-row gap-2 justify-center pt-2">
                  <a
                    href={`https://wa.me/234${OFFICE_CONTACTS.whatsappNumber.slice(1)}?text=${encodeURIComponent(`Hello Humility Infotech, I just submitted the contact form details for "${formData.name}". I'd like to expedite my response if possible!`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
                  >
                    Expedite via WhatsApp Chat
                  </a>
                  <button
                    onClick={resetForm}
                    className="py-2.5 px-4 rounded-lg bg-slate-950 hover:bg-slate-900 border border-slate-805 text-white font-bold text-xs"
                  >
                    Submit Another Query
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" id="contact-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1">
                    <label htmlFor="form-name" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Your Full Name <span className="text-amber-500">*</span></label>
                    <input
                      type="text"
                      id="form-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Segun Adeyemi"
                      className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-850 focus:border-blue-500 focus:outline-none text-xs sm:text-sm placeholder:text-slate-600 focus:ring-1 focus:ring-blue-500 transition-all"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-1">
                    <label htmlFor="form-phone" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Phone Number <span className="text-amber-500">*</span></label>
                    <input
                      type="tel"
                      id="form-phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 09020640937"
                      className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-850 focus:border-blue-500 focus:outline-none text-xs sm:text-sm placeholder:text-slate-600 focus:ring-1 focus:ring-blue-500 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email field */}
                  <div className="space-y-1">
                    <label htmlFor="form-email" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      id="form-email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. sege@construction.com"
                      className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-850 focus:border-blue-500 focus:outline-none text-xs sm:text-sm placeholder:text-slate-600 focus:ring-1 focus:ring-blue-500 transition-all"
                    />
                  </div>

                  {/* Subject field dropdown */}
                  <div className="space-y-1">
                    <label htmlFor="form-subject" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Service Required</label>
                    <select
                      id="form-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-850 focus:border-blue-500 focus:outline-none text-xs sm:text-sm focus:ring-1 focus:ring-blue-500 transition-all cursor-pointer"
                    >
                      <option value="Computer Engineering">Computer Engineering & repairs</option>
                      <option value="Web Development">Website Design & development</option>
                      <option value="Graphics Design">Graphics Design & branding</option>
                      <option value="Video Editing">Professional Video Editing</option>
                      <option value="General Support">General Support and other consultations</option>
                    </select>
                  </div>
                </div>

                {/* Message text area */}
                <div className="space-y-1">
                  <label htmlFor="form-message" className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Brief Project Description <span className="text-amber-500">*</span></label>
                  <textarea
                    id="form-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Provide details about your hardware faults, flyer revisions, web specs, or budget preferences..."
                    className="w-full px-4 py-3 bg-slate-950 text-white rounded-xl border border-slate-850 focus:border-blue-500 focus:outline-none text-xs sm:text-sm placeholder:text-slate-600 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                  />
                </div>

                {/* Submit button indicator */}
                <button
                  type="submit"
                  id="btn-submit-contact"
                  disabled={formState === 'submitting'}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-slate-900 bg-amber-500 hover:bg-amber-400 active:scale-95 disabled:opacity-50 transition-all cursor-pointer text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>{formState === 'submitting' ? 'Submitting Message...' : 'Transmit Inquiry'}</span>
                </button>

                {formState === 'error' && (
                  <div className="p-3 bg-red-950/40 border border-red-900/30 rounded-xl flex items-center gap-2 text-red-400 text-xs text-left">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>Please fill in all necessary inputs to complete form delivery safely.</span>
                  </div>
                )}
              </form>
            )}
          </div>

        </div>

        {/* Dual branch custom responsive maps toggle integration */}
        <div className="mt-16 space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-850 pb-5 text-left">
            <div>
              <h3 className="text-lg font-extrabold text-white uppercase tracking-wider">
                Geographical Maps Coordinates
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm">
                Toggle map to preview roads and directions to Olodo (Ibadan) community or Nurudeen (Ogbomosho) area.
              </p>
            </div>

            {/* Interactive map coordinates triggers */}
            <div className="flex gap-2">
              <button
                id="toggle-map-ibadan"
                type="button"
                onClick={() => setActiveMap('ibadan')}
                className={`px-4.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  activeMap === 'ibadan'
                    ? 'bg-blue-500 text-white border-blue-500 shadow-md'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                1. Head Office (Ibadan)
              </button>

              <button
                id="toggle-map-ogbomosho"
                type="button"
                onClick={() => setActiveMap('ogbomosho')}
                className={`px-4.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  activeMap === 'ogbomosho'
                    ? 'bg-indigo-500 text-white border-indigo-500 shadow-md'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                2. Branch Office (Ogbomosho)
              </button>
            </div>
          </div>

          {/* Map Frame container with loading states */}
          <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 relative shadow-2xl">
            <iframe
              id="google-maps-iframe-frame"
              title="Humility Infotech Branch Locations Map"
              src={mapsEmbedUrls[activeMap]}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 z-10"
            />
            {/* Loading background spinner placeholder */}
            <div className="absolute inset-0 bg-slate-950 flex flex-col justify-center items-center z-0">
              <div className="w-8 h-8 rounded-full border-2 border-slate-800 border-t-blue-500 animate-spin" />
              <p className="text-slate-650 text-xs mt-3">Fetching branch coordinates...</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
