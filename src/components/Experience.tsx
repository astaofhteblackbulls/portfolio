import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, CheckCircle2, Calendar } from 'lucide-react';
import { experience } from '../data/portfolio';

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="experience" className="section-padding relative" style={{ zIndex: 2 }}>
      <div className="max-w-5xl mx-auto" ref={ref}>
        <div className="section-label">Experience</div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold text-text-primary mb-10"
        >
          Where I've
          <br />
          <span className="gradient-text">made impact.</span>
        </motion.h2>

        <div className="space-y-6">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass glass-hover rounded-3xl p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shrink-0 shadow-lg shadow-purple-500/20">
                  <Users size={22} className="text-white" />
                </div>

                <div className="flex-1">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-text-primary">{exp.role}</h3>
                      <p className="text-primary-light font-semibold text-sm">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-text-secondary glass px-3 py-1.5 rounded-full w-fit">
                      <Calendar size={11} />
                      {exp.period}
                    </div>
                  </div>

                  <p className="text-sm text-text-secondary leading-relaxed mb-5">
                    {exp.description}
                  </p>

                  {/* Responsibilities */}
                  <div className="grid sm:grid-cols-2 gap-2">
                    {exp.responsibilities.map((resp) => (
                      <div key={resp} className="flex items-start gap-2 text-sm text-text-secondary">
                        <CheckCircle2 size={14} className="text-emerald-400 mt-0.5 shrink-0" />
                        {resp}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
