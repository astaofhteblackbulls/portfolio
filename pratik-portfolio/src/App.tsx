import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { ParticleBackground } from './components/ParticleBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Hackathons } from './components/Hackathons';
import { Achievements } from './components/Achievements';
import { GitHubSection } from './components/GitHubSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useScrollProgress } from './hooks/useScrollProgress';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Loading */}
      <LoadingScreen isLoading={isLoading} />

      {/* Custom cursor */}
      <CustomCursor />

      {/* Scroll progress bar */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Particle canvas */}
      <ParticleBackground />

      {/* Noise texture overlay */}
      <div className="fixed inset-0 noise-overlay pointer-events-none" style={{ zIndex: 1 }} />

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative"
      >
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Hackathons />
          <Achievements />
          <GitHubSection />
          <Contact />
        </main>
        <Footer />
      </motion.div>
    </>
  );
}
