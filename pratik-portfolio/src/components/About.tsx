import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, GraduationCap, Heart, Cpu, Globe, Users } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { useCounter } from '../hooks/useCounter';
import { stats } from '../data/portfolio';

function StatsRow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const counts = [
    useCounter(stats[0].value, 2000, inView),
    useCounter(stats[1].value, 2000, inView),
    useCounter(stats[2].value, 2000, inView),
    useCounter(stats[3].value, 2000, inView),
  ];

  return (
    <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: i * 0.1 + 0.2, duration: 0.5, ease: 'backOut' }}
          className="glass glass-hover rounded-2xl p-5 text-center"
        >
          <div className="text-3xl font-black gradient-text mb-1">
            {counts[i]}{stat.suffix}
          </div>
          <div className="text-xs text-text-secondary leading-tight">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
}

const interests = [
  { icon: Cpu, label: 'Artificial Intelligence' },
  { icon: Globe, label: 'Web Development' },
  { icon: Heart, label: 'Startups' },
  { icon: Users, label: 'Community Building' },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="section-padding relative" style={{ zIndex: 2 }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          {/* Label */}
          <div className="section-label">About me</div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left — Story */}
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="text-3xl sm:text-4xl font-bold text-text-primary mb-6"
              >
                Building with purpose,
                <br />
                <span className="gradient-text">one project at a time.</span>
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="space-y-4 text-text-secondary leading-relaxed"
              >
                <p>
                  I'm a Computer Science Engineering student specializing in{' '}
                  <span className="text-primary-light font-medium">Artificial Intelligence & Machine Learning</span>{' '}
                  at GL Bajaj Group of Institutions, Mathura.
                </p>
                <p>
                  Beyond academics, I actively build web applications, compete in hackathons, manage
                  technical projects, and contribute to student communities — driven by a belief that
                  technology should solve real human problems.
                </p>
                <p>
                  I'm also the{' '}
                  <span className="text-primary-light font-medium">co-founder of Heart Junction</span>
                  , a startup turning handcrafted personalized gifts into meaningful connections between
                  people — because emotion and creativity are the most powerful things to build with.
                </p>
              </motion.div>

              {/* Meta info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.35, duration: 0.6 }}
                className="mt-8 flex flex-col gap-3"
              >
                <div className="flex items-center gap-3 text-sm text-text-secondary">
                  <MapPin size={15} className="text-primary shrink-0" />
                  {personalInfo.location}
                </div>
                <div className="flex items-center gap-3 text-sm text-text-secondary">
                  <GraduationCap size={15} className="text-primary shrink-0" />
                  {personalInfo.education.degree}
                </div>
                <div className="flex items-center gap-3 text-sm text-text-secondary">
                  <Globe size={15} className="text-primary shrink-0" />
                  {personalInfo.education.institution}
                </div>
              </motion.div>
            </div>

            {/* Right — Interests + Visual */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="glass rounded-3xl p-8 gradient-border"
              >
                <h3 className="text-sm font-mono text-primary mb-6 uppercase tracking-widest">
                  Areas of Interest
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {interests.map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-border hover:border-primary/30 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
                        <Icon size={15} className="text-primary-light" />
                      </div>
                      <span className="text-xs text-text-secondary font-medium">{label}</span>
                    </div>
                  ))}
                </div>

                {/* Divider */}
                <div className="my-6 h-px bg-border" />

                {/* Core values */}
                <div className="space-y-2">
                  {['Product Builder', 'ML Practitioner', 'Startup Co-founder', 'Student Leader'].map((v) => (
                    <div key={v} className="flex items-center gap-2 text-sm text-text-secondary">
                      <div className="w-1 h-1 rounded-full bg-primary" />
                      {v}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Stats */}
          <StatsRow />
        </motion.div>
      </div>
    </section>
  );
}
