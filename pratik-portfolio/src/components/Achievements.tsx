import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Code2, Calendar, Users, type LucideIcon } from 'lucide-react';
import { achievements } from '../data/portfolio';

const iconMap: Record<string, LucideIcon> = {
  Briefcase, Code2, Calendar, Users,
};

export function Achievements() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="achievements" className="section-padding relative" style={{ zIndex: 2 }}>
      <div className="max-w-5xl mx-auto" ref={ref}>
        <div className="section-label">Achievements</div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold text-text-primary mb-10"
        >
          Milestones &
          <br />
          <span className="gradient-text">recognitions.</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievements.map((ach, i) => {
            const Icon = iconMap[ach.icon] ?? Briefcase;
            return (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5, ease: 'backOut' }}
                className="glass glass-hover rounded-3xl p-6 text-center group"
              >
                {/* Glow icon */}
                <div className="relative mx-auto w-16 h-16 mb-5">
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${ach.gradient} opacity-20 blur-lg group-hover:opacity-40 transition-opacity`} />
                  <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${ach.gradient} flex items-center justify-center shadow-lg`}>
                    <Icon size={24} className="text-white" />
                  </div>
                </div>

                <h3 className="font-bold text-text-primary mb-2">{ach.title}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">{ach.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
