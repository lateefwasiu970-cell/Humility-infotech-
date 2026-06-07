import React, { useState } from 'react';
import { PORTFOLIO, OFFICE_CONTACTS } from '../data';
import { ExternalLink, Tag, MessageSquare, ArrowRight, X, Layers } from 'lucide-react';
import { PortfolioProject } from '../types';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'engineering' | 'graphics' | 'video' | 'web'>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const categories = [
    { label: 'All Projects', id: 'all' as const },
    { label: 'Computer Engineering', id: 'engineering' as const },
    { label: 'Graphics Design', id: 'graphics' as const },
    { label: 'Video Editing', id: 'video' as const },
    { label: 'Website Design', id: 'web' as const },
  ];

  // Map database category labels
  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'engineering': return 'Computer Engineering';
      case 'graphics': return 'Graphics Design';
      case 'video': return 'Video Editing';
      case 'web': return 'Website Development';
      default: return category;
    }
  };

  const filteredProjects = activeCategory === 'all'
    ? PORTFOLIO
    : PORTFOLIO.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-[#0F172A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-blue-500 mb-2">Our Work</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Recent Client Deliveries
          </h2>
          <p className="text-slate-400 text-sm">
            Explore authentic projects in systems engineering, visual graphics design systems, custom video adverts, and responsive web portals.
          </p>
        </div>

        {/* Filtrations Category Menu */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-10" id="portfolio-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-blue-500 text-white border-blue-500 shadow-md shadow-blue-500/10 scale-105'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white hover:bg-slate-850'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="portfolio-grid">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-${project.id}`}
              className="group relative bg-[#1E293B]/40 rounded-2xl border border-slate-800/80 overflow-hidden shadow-lg hover:border-slate-700 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Frame */}
              <div className="relative aspect-video overflow-hidden bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 pointer-events-none"
                />
                
                {/* Visual Glass Tag */}
                <span className="absolute top-3 left-3 px-3 py-1 bg-slate-900/80 backdrop-blur-md rounded-full text-[10px] font-mono tracking-wide text-blue-400 border border-slate-800">
                  {getCategoryLabel(project.category)}
                </span>
              </div>

              {/* Informational Panel */}
              <div className="p-5 flex flex-col justify-between flex-1 text-left">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-amber-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <div className="mt-auto">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-950 text-[10px] font-mono text-slate-400">
                        <Tag className="w-2.5 h-2.5 text-blue-500" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-800 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white transition-all cursor-pointer"
                  >
                    <span>View Specifications</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12 p-8 border border-dashed border-slate-800 rounded-2xl bg-slate-900/20">
            <Layers className="w-8 h-8 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400 text-sm">No recent projects deployed under this category page yet.</p>
          </div>
        )}

      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0F172A] border border-slate-800 rounded-2xl max-w-2xl w-full p-6 relative shadow-2xl overflow-y-auto max-h-[90vh]">
            
            <button
              id="close-project-modal"
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 bg-slate-900 rounded-full text-slate-400 hover:text-white border border-slate-800 hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-800 mb-6">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Modal text layout */}
            <div className="text-left space-y-4">
              <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-mono border border-blue-500/20">
                {getCategoryLabel(selectedProject.category)}
              </span>

              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                {selectedProject.title}
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Technologies & Scope Delivered:</p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 rounded bg-slate-900 text-xs font-mono text-white border border-slate-800">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-6 border-t border-slate-800/85 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/234${OFFICE_CONTACTS.whatsappNumber.slice(1)}?text=${encodeURIComponent(`Hello Humility Infotech, I am looking at your portfolio project "${selectedProject.title}" and would like to build or procure an equivalent service!`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 flex items-center justify-center gap-1.5 py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl"
                >
                  <MessageSquare className="w-4 h-4 text-white fill-current/15" />
                  <span>Request Equivalent Solution on WhatsApp</span>
                </a>

                <button
                  onClick={() => {
                    setSelectedProject(null);
                    // trigger quote estimator
                    const quoteBtn = document.getElementById('btn-quote-header');
                    if (quoteBtn) quoteBtn.click();
                  }}
                  className="w-full sm:w-auto py-3 px-5 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-sm rounded-xl transition-all"
                >
                  Configure Custom Quote
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
