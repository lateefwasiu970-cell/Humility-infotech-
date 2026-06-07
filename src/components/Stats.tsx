import React, { useState, useEffect, useRef } from 'react';
import { STATS } from '../data';
import { Award, CheckCircle, Flame, Target } from 'lucide-react';

export default function Stats() {
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          // Trigger simultaneous counter triggers
          STATS.forEach((stat, idx) => {
            const start = 0;
            const end = stat.value;
            const duration = 2000; // 2 seconds
            const startTime = performance.now();

            const updateCount = (currentTime: number) => {
              const elapsedTime = currentTime - startTime;
              if (elapsedTime >= duration) {
                setCounts(prev => {
                  const next = [...prev];
                  next[idx] = end;
                  return next;
                });
              } else {
                const progress = elapsedTime / duration;
                // ease out exp
                const easeOutQuad = progress * (2 - progress);
                const currentCount = Math.floor(easeOutQuad * (end - start) + start);
                setCounts(prev => {
                  const next = [...prev];
                  next[idx] = currentCount;
                  return next;
                });
                requestAnimationFrame(updateCount);
              }
            };

            requestAnimationFrame(updateCount);
          });
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasAnimated]);

  const icons = [
    <CheckCircle className="w-5 h-5 text-blue-400" />,
    <Award className="w-5 h-5 text-emerald-400" />,
    <Flame className="w-5 h-5 text-amber-500" />,
    <Target className="w-5 h-5 text-purple-400" />
  ];

  return (
    <section
      ref={sectionRef}
      id="statistics"
      className="py-16 bg-gradient-to-tr from-slate-950 to-slate-900 border-t border-b border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          
          {STATS.map((stat, idx) => (
            <div
              key={stat.id}
              className="text-center space-y-2 p-4 rounded-xl bg-slate-900/20 border border-slate-850/40 relative group hover:bg-slate-900/55 transition-colors"
            >
              {/* Little Floating Tech Accent */}
              <div className="absolute top-1 right-1 opacity-25 group-hover:opacity-100 transition-opacity">
                {icons[idx]}
              </div>

              {/* Counting Value Display */}
              <div className="flex items-baseline justify-center">
                <span className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white font-mono">
                  {counts[idx]}
                </span>
                <span className="text-xl sm:text-2xl font-black text-amber-500 tracking-tight ml-0.5">
                  {stat.suffix.replace(String(stat.value), '')}
                </span>
              </div>

              {/* Title & Description Label */}
              <div>
                <p className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-slate-300 font-sans">
                  {stat.label}
                </p>
                <p className="text-[10px] sm:text-xs text-slate-500 max-w-xs mx-auto leading-tight mt-1">
                  {stat.description}
                </p>
              </div>

              {/* Bottom active block line */}
              <div className="absolute bottom-0 inset-x-8 h-0.5 bg-gradient-to-r from-blue-500 to-amber-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
