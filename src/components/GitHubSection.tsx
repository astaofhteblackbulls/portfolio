import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Github, Star, GitFork, Circle, ExternalLink, RefreshCw } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

interface GHRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  topics: string[];
}

const langColors: Record<string, string> = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#3572a5',
  Java: '#b07219',
  HTML: '#e34c26',
  CSS: '#563d7c',
  C: '#555555',
  Shell: '#89e051',
};

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days < 1) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 30) return `${days}d ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
}

// Extract username from URL
const GH_USER = personalInfo.github.replace('https://github.com/', '');

export function GitHubSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [repos, setRepos] = useState<GHRepo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fetched = useRef(false);

  const fetchRepos = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(
        `https://api.github.com/users/${GH_USER}/repos?sort=updated&per_page=6&type=public`
      );
      if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
      const data: GHRepo[] = await res.json();
      setRepos(data);
    } catch (e) {
      setError('Could not load repositories. Please check the GitHub username or try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (inView && !fetched.current) {
      fetched.current = true;
      fetchRepos();
    }
  }, [inView]);

  return (
    <section id="github" className="section-padding relative" style={{ zIndex: 2 }}>
      <div className="max-w-5xl mx-auto" ref={ref}>
        <div className="section-label">GitHub</div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
            Open source &
            <br />
            <span className="gradient-text">public work.</span>
          </h2>

          <div className="flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-sm"
            >
              <Github size={15} />
              <span>@{GH_USER}</span>
            </a>
            <button
              onClick={fetchRepos}
              className="w-9 h-9 rounded-xl glass glass-hover flex items-center justify-center text-text-secondary hover:text-primary-light"
              title="Refresh"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass rounded-2xl p-5 animate-pulse">
                <div className="h-4 bg-white/5 rounded mb-3 w-3/4" />
                <div className="h-3 bg-white/5 rounded mb-2 w-full" />
                <div className="h-3 bg-white/5 rounded w-2/3" />
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="glass rounded-2xl p-8 text-center text-text-secondary">
            <Github size={32} className="mx-auto mb-3 opacity-40" />
            <p className="text-sm">{error}</p>
            <button onClick={fetchRepos} className="btn-secondary mt-4 mx-auto text-xs">
              Try Again
            </button>
          </div>
        )}

        {/* Repos */}
        {!loading && !error && repos.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {repos.map((repo, i) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                className="glass glass-hover rounded-2xl p-5 flex flex-col gap-3 group"
              >
                {/* Name */}
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-sm text-text-primary group-hover:text-primary-light transition-colors truncate">
                    {repo.name}
                  </h3>
                  <ExternalLink size={13} className="text-text-secondary shrink-0 mt-0.5" />
                </div>

                {/* Description */}
                <p className="text-xs text-text-secondary leading-relaxed line-clamp-2 flex-1">
                  {repo.description || 'No description provided.'}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between text-xs text-text-secondary pt-2 border-t border-border">
                  <div className="flex items-center gap-3">
                    {repo.language && (
                      <span className="flex items-center gap-1">
                        <Circle
                          size={8}
                          fill={langColors[repo.language] ?? '#888'}
                          stroke="none"
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Star size={11} />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={11} />
                      {repo.forks_count}
                    </span>
                  </div>
                  <span>{timeAgo(repo.updated_at)}</span>
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
