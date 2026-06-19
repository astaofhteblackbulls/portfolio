import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Layout, Server, Database, Wrench, Brain, type LucideIcon } from 'lucide-react';
import { skills } from '../data/portfolio';

const iconMap: Record<string, LucideIcon> = {
  Code2, Layout, Server, Database, Wrench, Brain,
};

export function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="section-padding relative" style={{ zIndex: 2 }}>
      <div className="max-w-5xl mx-auto" ref={ref}>
        <div className="section-label">Skills</div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
            Tools & technologies
            <br />
            <span className="gradient-text">I work with.</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, i) => {
            const Icon = iconMap[skill.icon] ?? Code2;
            return (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.5, ease: 'easeOut' }}
                className="glass glass-hover rounded-2xl p-6 group"
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center shadow-lg`}>
                    <Icon size={18} className="text-white" />
                  </div>
                  <h3 className="font-semibold text-text-primary">{skill.category}</h3>
                </div>

                {/* Items */}
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span key={item} className="tag group-hover:border-primary/40 transition-colors">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
