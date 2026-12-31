import React, { useEffect, useState } from 'react';
import { ExternalLink, GitFork, Star, Users, BookOpen, Layers } from 'lucide-react';
import { Github } from './BrandIcons';
import './Contributions.css';

async function getGitHub(path, signal) {
  const response = await fetch(`https://api.github.com/${path}`, { signal });
  if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
  return response.json();
}

async function countStars(username, signal) {
  let stars = 0;
  for (let page = 1; ; page++) {
    const repos = await getGitHub(
      `users/${username}/repos?type=owner&per_page=100&page=${page}`, signal
    );
    stars += repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
    if (repos.length < 100) return stars;
  }
}

const username = 'CaneCilia';
const refreshMs = 10 * 60 * 1000;
const cache = new Map();

const chartUrl = `https://ghchart.rshah.org/8b5cf6/${username}?v=${Math.floor(Date.now() / refreshMs)}`;

const profiles = [
  {
    name: 'LinkedIn',
    logo: 'linkedin.png',
    description: 'Work history, recommendations and project updates.',
    url: 'https://www.linkedin.com/in/kanishkar42/',
  },
  {
    name: 'Google Developer Program',
    logo: 'search.png',
    description: 'Google Cloud skill badges and Firebase projects.',
    url: 'https://g.dev/kanecodebytecrafter',
  },
  {
    name: 'AMD Developer Community',
    logo: 'amd.png',
    description: 'Experiments with ROCm and local language models on AMD GPUs.',
    url: 'https://devcommunity.amd.com/u/kanishkar_ravichandr',
  },
];

const Contributions = () => {
  const [stats, setStats] = useState({
    repos: '…', stars: '…', followers: '…', commits: '…'
  });

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const update = async (key, fallback, load) => {
      let entry = cache.get(key);
      let failed = false;
      if (!entry || Date.now() - entry.time >= refreshMs) {
        try {
          const values = await load();
          if (signal.aborted) return;
          entry = { values, time: Date.now() };
          cache.set(key, entry);
        } catch {
          failed = true;
        }
      }
      if (!signal.aborted) {
        setStats(prev => ({
          ...prev,
          ...(entry?.values || fallback),
          failures: { ...prev.failures, [key]: failed },
        }));
      }
    };

    const refresh = () => {
      update('profile', { repos: '—', followers: '—' }, async () => {
        const profile = await getGitHub('users/' + username, signal);
        return { repos: profile.public_repos, followers: profile.followers };
      });
      update('stars', { stars: '—' }, async () => ({ stars: await countStars(username, signal) }));
      update('commits', { commits: '—' }, async () => {
        const result = await getGitHub('search/commits?q=author:' + username + '&per_page=1', signal);
        if (result.incomplete_results) throw new Error('Incomplete GitHub count');
        return { commits: result.total_count };
      });
    };
    refresh();
    const timer = setInterval(refresh, refreshMs + 5000);
    return () => {
      clearInterval(timer);
      controller.abort();
    };
  }, []);

  const gitHubStats = {
    username,
    fullName: "Kanishkar R",
    bio: "Codebyte Crafter | AI & Automation Systems Architect",
    avatarUrl: `https://github.com/${username}.png`,
    ...stats
  };

  return (
    <section id="contributions" className="contributions-section">
      <div className="glow-orb glow-orb-purple" style={{ right: '5%', top: '10%', opacity: 0.15 }} />

      <div className="section-header">
        <h2 className="section-title">Contributions & Impact</h2>
        <p className="section-subtitle">
          My public GitHub activity and developer profiles.
        </p>
      </div>

      <div className="contributions-container">
        {/* Featured GitHub Profile Card */}
        <div className="github-profile-card glass animate-slide-up">
          <div className="github-card-main">
            {/* Profile Info Side */}
            <div className="github-profile-info">
              <div className="github-avatar-wrapper">
                <img src={gitHubStats.avatarUrl} alt={gitHubStats.fullName} className="github-avatar" />
              </div>

              <div className="github-user-meta">
                <div className="github-brand-label">
                  <Github size={18} />
                  <span>GitHub Profile</span>
                </div>
                <h3>{gitHubStats.fullName}</h3>
                <a
                  href={`https://github.com/${gitHubStats.username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-handle"
                >
                  @{gitHubStats.username} <ExternalLink size={12} />
                </a>
                <p className="github-bio">{gitHubStats.bio}</p>
              </div>
            </div>

            {/* Quick Stats Side */}
            <div className="github-quick-stats">
              <div className="github-stat-item">
                <div className="github-stat-icon-box">
                  <Layers size={18} />
                </div>
                <div className="github-stat-values">
                  <span className="github-stat-num">{gitHubStats.repos}</span>
                  <span className="github-stat-label">Repositories</span>
                </div>
              </div>

              <div className="github-stat-item">
                <div className="github-stat-icon-box">
                  <Star size={18} />
                </div>
                <div className="github-stat-values">
                  <span className="github-stat-num">{gitHubStats.stars}</span>
                  <span className="github-stat-label">Stars Earned</span>
                </div>
              </div>

              <div className="github-stat-item">
                <div className="github-stat-icon-box">
                  <Users size={18} />
                </div>
                <div className="github-stat-values">
                  <span className="github-stat-num">{gitHubStats.followers}</span>
                  <span className="github-stat-label">Followers</span>
                </div>
              </div>

              <div className="github-stat-item">
                <div className="github-stat-icon-box">
                  <GitFork size={18} />
                </div>
                <div className="github-stat-values">
                  <span className="github-stat-num">{gitHubStats.commits}</span>
                  <span className="github-stat-label" title="Public commits authored by this account and indexed by GitHub">Total Commits</span>
                </div>
              </div>
            </div>
          </div>

          {Object.values(stats.failures || {}).some(Boolean) && (
            <p className="github-refresh-note" role="status">
              Some counts could not refresh. Showing the last available values or a dash.
            </p>
          )}

          {/* GitHub Contribution Graph */}
          <div className="github-graph-section">
            <div className="github-graph-header">
              <div className="github-graph-title-box">
                <BookOpen size={16} />
                <h4>Commit Contribution Graph</h4>
              </div>
              <span className="github-graph-desc">Last 12 Months Activity</span>
            </div>

            <div className="github-chart-wrapper">
              <img
                src={chartUrl}
                alt={`${gitHubStats.username}'s GitHub Contribution Chart`}
                className="github-chart-img"
              />
            </div>

            <div className="github-graph-footer">
              <div className="chart-legend">
                <span>Less</span>
                <span className="legend-cell lvl-0"></span>
                <span className="legend-cell lvl-1"></span>
                <span className="legend-cell lvl-2"></span>
                <span className="legend-cell lvl-3"></span>
                <span className="legend-cell lvl-4"></span>
                <span>More</span>
              </div>

              <a
                href={`https://github.com/${gitHubStats.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="github-link-btn"
              >
                Explore GitHub Repositories <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        <nav className="profile-directory" aria-labelledby="profile-directory-title">
          <h3 id="profile-directory-title">Find me elsewhere</h3>
          <ul>
            {profiles.map(({ name, logo, description, url }) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  <img src={process.env.PUBLIC_URL + '/icons/' + logo} alt="" />
                  <span>
                    <strong>{name}</strong>
                    {description}
                  </span>
                  <span className="profile-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
};

export default Contributions;
