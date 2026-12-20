import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookMarked, Calendar, GitFork, Star } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';
import { GitHubIcon } from './Icons';

interface RepoRecord {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

// Verified public repositories snapshot from https://github.com/prustygopal88-max
// (used cleanly as fallback if live GitHub API is offline or rate-limited)
const FALLBACK_REPOS: RepoRecord[] = [
  {
    name: 'FORENSIQ',
    html_url: 'https://github.com/prustygopal88-max/FORENSIQ',
    description:
      'An explainable, NLP-driven digital forensic investigation system for heterogeneous event correlation and temporal query resolution across cybersecurity logs.',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-10-16T20:34:53Z',
  },
  {
    name: 'multimodal-deepfake-detection',
    html_url: 'https://github.com/prustygopal88-max/multimodal-deepfake-detection',
    description:
      'Multimodal deepfake and synthetic media forensic engine fusing spatial HOG, temporal keyframe variance, and 30-band MFCC acoustic spectral analysis.',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-10-01T07:40:32Z',
  },
  {
    name: 'Smart_DIP_Panorama',
    html_url: 'https://github.com/prustygopal88-max/Smart_DIP_Panorama',
    description:
      'Scale-Invariant Multi-Frame Panoramic Image Stitching Studio with 7-Step Explainable AI (XAI), SIFT, RANSAC Homography, and Zero-Ghosting Voronoi Medial Seams.',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-10-23T18:45:00Z',
  },
  {
    name: 'spark-network-intrusion-detection',
    html_url: 'https://github.com/prustygopal88-max/spark-network-intrusion-detection',
    description:
      'Scalable Network Intrusion Detection System using Apache Spark, PySpark MLlib, CICIDS2017, and Streamlit.',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-10-16T19:53:06Z',
  },
];

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export function GitHubSection() {
  const [repos, setRepos] = useState<RepoRecord[]>(FALLBACK_REPOS);
  const [dataSource, setDataSource] = useState<'cached' | 'live'>('cached');

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHub() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${PORTFOLIO.person.githubUsername}/repos?sort=updated&per_page=8`,
          { signal: controller.signal }
        );
        if (!res.ok) return;
        const data = (await res.json()) as RepoRecord[];
        if (Array.isArray(data) && data.length > 0) {
          setRepos(
            data.map((r) => ({
              name: r.name,
              html_url: r.html_url,
              description: r.description,
              language: r.language,
              stargazers_count: r.stargazers_count,
              forks_count: r.forks_count,
              updated_at: r.updated_at,
            }))
          );
          setDataSource('live');
        }
      } catch {
        // Keep verified fallback gracefully without errors.
      }
    }

    loadGitHub();
    return () => controller.abort();
  }, []);

  return (
    <section id="github" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="flex-1">
            <SectionHeader
              index="05"
              eyebrow="Open Source"
              title="Verified GitHub repositories."
              subtitle="Public repositories from github.com/prustygopal88-max, fetched live with a verified snapshot fallback."
            />
          </div>
          <a
            href={PORTFOLIO.person.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-12 md:mb-16 self-start sm:self-end inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium shrink-0 transition-all hover:brightness-110"
            style={{
              backgroundColor: 'var(--card-glass)',
              border: '1px solid var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            <GitHubIcon className="h-4 w-4" />
            <span>View My GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent-teal-highlight)' }} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {repos.slice(0, 4).map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.54, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="block h-full"
            >
              <SpotlightCard className="h-full p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <BookMarked className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-indigo-hover)' }} />
                      <h3
                        className="font-mono-tech text-sm sm:text-[15px] font-semibold truncate"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {repo.name}
                      </h3>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-55 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--accent-teal-highlight)' }} />
                  </div>
                  <p className="text-[13.5px] leading-relaxed line-clamp-3" style={{ color: 'var(--text-secondary)' }}>
                    {repo.description || 'Public GitHub repository.'}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[11px]" style={{ borderTop: '1px solid var(--border-hairline)', color: 'var(--text-muted)' }}>
                  <div className="flex items-center gap-4">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#818CF8' }} />
                        {repo.language}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3 w-3" />
                      {repo.forks_count}
                    </span>
                  </div>
                  {repo.updated_at && (
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(repo.updated_at)}
                    </span>
                  )}
                </div>
              </SpotlightCard>
            </motion.a>
          ))}
        </div>

        {/* Pinned team repo callout */}
        <div className="mt-5">
          <a
            href="https://github.com/Vrushan18/FedCredit"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <SpotlightCard className="p-5 sm:p-6" spotlightColor="rgba(20, 184, 166, 0.16)">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent-teal-highlight)' }}>
                    Pinned Team Repository
                  </span>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="font-mono-tech text-sm sm:text-[15px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                      Vrushan18/FedCredit
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-teal-highlight)' }} />
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    Collaborative Final Year federated learning project repository pinned on Gopal&apos;s GitHub profile.
                  </p>
                </div>
                <div className="font-mono-tech text-[10.5px] shrink-0" style={{ color: 'var(--text-muted)' }}>
                  Source status: {dataSource === 'live' ? 'Live GitHub API' : 'Verified profile snapshot'}
                </div>
              </div>
            </SpotlightCard>
          </a>
        </div>
      </div>
    </section>
  );
}
