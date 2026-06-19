import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu, Cloud, Rocket, Trophy, type LucideIcon } from 'lucide-react';
import { hackathons } from '../data/portfolio';

const iconMap: Record<string, LucideIcon> = {
  Cpu, Cloud, Rocket, Trophy,
};

export function Hackathons() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="hackathons" className="section-padding relative" style={{ zIndex: 2 }}>
      <div className="max-w-5xl mx-auto" ref={ref}>
        <div className="section-label">Hackathons</div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold text-text-primary mb-10"
        >
          Competing,
          <br />
          <span className="gradient-text">building, shipping fast.</span>
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Center line - desktop only */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent -translate-x-1/2" />

          <div className="space-y-8">
            {hackathons.map((h, i) => {
              const Icon = iconMap[h.icon] ?? Cpu;
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={h.name}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.12, duration: 0.6, ease: 'easeOut' }}
                  className={`relative flex md:items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col gap-4`}
                >
                  {/* Card */}
                  <div className="md:w-[calc(50%-2rem)] glass glass-hover rounded-2xl p-6 group">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${h.color} flex items-center justify-center shrink-0 shadow-lg`}>
                        <Icon size={20} className="text-white" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h3 className="font-bold text-text-primary group-hover:text-primary-light transition-colors">
                            {h.name}
                          </h3>
                          <span className="text-xs text-text-secondary font-mono px-2 py-0.5 rounded-full bg-white/5 border border-border shrink-0">
                            {h.year}
                          </span>
                        </div>
                        <p className="text-sm text-text-secondary leading-relaxed">{h.description}</p>
                      </div>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary border-2 border-background shadow-lg shadow-primary/50 z-10" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
