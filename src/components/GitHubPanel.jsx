import { useEffect, useState } from 'react';
import { github, profile, projects } from '../data.js';
import { Icon, Reveal, SectionHeading } from './ui.jsx';

function repoNameFromUrl(url) {
  try {
    const parts = new URL(url).pathname.split('/').filter(Boolean);
    return parts[parts.length - 1] ?? '';
  } catch {
    return '';
  }
}

export default function GitHubPanel() {
  const [stats, setStats] = useState(null);
  const [avatar, setAvatar] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHubData() {
      try {
        const [userResponse, reposResponse] = await Promise.all([
          fetch(github.api.user, { signal: controller.signal }),
          fetch(github.api.repos, { signal: controller.signal }),
        ]);
        if (!userResponse.ok || !reposResponse.ok) return;

        const [userData, reposData] = await Promise.all([
          userResponse.json(),
          reposResponse.json(),
        ]);
        if (!userData || !Array.isArray(reposData)) return;

        setAvatar(userData.avatar_url || '');
        setStats({
          repositories: userData.public_repos,
          followers: userData.followers,
          stars: reposData.reduce((total, repo) => total + (repo.stargazers_count || 0), 0),
        });
      } catch {
        setStats(null);
      }
    }

    loadGitHubData();
    return () => controller.abort();
  }, []);

  const hasStats =
    stats &&
    Object.values(stats).every((value) => typeof value === 'number' && Number.isFinite(value));

  return (
    <section id="github" className="section github-section" aria-labelledby="github-title">
      <div className="container">
        <SectionHeading {...github.heading} id="github-title" />

        <Reveal className="card github-panel">
          <div className="github-header">
            <div className="github-identity">
              {avatar ? (
                <img className="github-avatar" src={avatar} alt="" />
              ) : (
                <span className="github-avatar github-avatar-fallback">{profile.initials}</span>
              )}
              <div>
                <span className="github-handle">@{profile.githubUser}</span>
                <p>{profile.name}</p>
              </div>
            </div>
            <a
              className="btn btn-ghost btn-small"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="github" size={16} />
              {github.viewProfile}
              <Icon name="arrowUpRight" size={15} />
            </a>
          </div>

          {hasStats && (
            <div className="github-stats" aria-label={github.statsLabel}>
              <div>
                <strong>{stats.repositories}</strong>
                <span>{github.statLabels.repositories}</span>
              </div>
              <div>
                <strong>{stats.followers}</strong>
                <span>{github.statLabels.followers}</span>
              </div>
              <div>
                <strong>{stats.stars}</strong>
                <span>{github.statLabels.stars}</span>
              </div>
            </div>
          )}

          <div className="github-repos">
            <h3 className="mini-heading">{github.reposTitle}</h3>
            <ul>
              {projects.items.map((project) => (
                <li key={project.repo}>
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    <span className="repo-icon">
                      <Icon name="code" size={17} />
                    </span>
                    <span className="repo-text">
                      <strong>{repoNameFromUrl(project.url)}</strong>
                      <span>{project.subtitle}</span>
                    </span>
                    <span className="repo-language">{github.codeLabel}</span>
                    <Icon name="arrowUpRight" size={17} className="repo-arrow" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
