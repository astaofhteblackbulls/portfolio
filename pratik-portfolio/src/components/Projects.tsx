import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Heart, Circle, TrendingUp, Shield, ExternalLink, CheckCircle2, type LucideIcon,
} from 'lucide-react';
import { projects } from '../data/portfolio';

const iconMap: Record<string, LucideIcon> = {
  Heart, Circle, TrendingUp, Shield,
};

const filterOptions = [
  { label: 'All', value: 'all' },
  { label: 'Web Dev', value: 'web' },
  { label: 'AI / ML', value: 'ai' },
  { label: 'Startup', value: 'startup' },
];

export function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-padding relative" style={{ zIndex: 2 }}>
      <div className="max-w-5xl mx-auto" ref={ref}>
        <div className="section-label">Projects</div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
            Things I've
            <br />
            <span className="gradient-text">built & shipped.</span>
          </h2>

          {/* Filter */}
          <div className="flex gap-2 flex-wrap">
            {filterOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setFilter(opt.value)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  filter === opt.value
                    ? 'bg-primary text-white shadow-lg shadow-primary/30'
                    : 'glass text-text-secondary hover:text-text-primary'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid sm:grid-cols-2 gap-6">
          <AnimatePresence>
            {filtered.map((project, i) => {
              const Icon = iconMap[project.icon] ?? Heart;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="glass glass-hover rounded-3xl overflow-hidden group"
                >
                  {/* Card Header with gradient */}
                  <div className={`relative h-32 bg-gradient-to-br ${project.gradient} p-6 flex items-end`}>
                    <div className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: `radial-gradient(circle at 80% 20%, white 0%, transparent 60%)`,
                      }}
                    />
                    <div className="relative flex items-center justify-between w-full">
                      <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                        <Icon size={22} className="text-white" />
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {project.tags.map((tag) => (
                          <span key={tag} className="px-2 py-0.5 rounded-full text-xs bg-white/20 text-white font-medium">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-primary-light transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-1.5 mb-6">
                      {project.features.map((f) => (
                        <div key={f} className="flex items-center gap-2 text-xs text-text-secondary">
                          <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
                          {f}
                        </div>
                      ))}
                    </div>

                    {/* Footer */}
                    <a
                      href={project.link}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-light hover:text-white transition-colors"
                    >
                      View Project <ExternalLink size={12} />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
