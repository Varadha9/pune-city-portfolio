import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { GithubIcon } from '../icons/BrandIcons';
import catalog from '../../data/githubProjects.json?raw';
import useGitHubProjects, { formatGitHubDate } from '../../hooks/useGitHubProjects';
import { PROJECTS_DATA } from '../../data/projects';
import { audioManager } from '../../utils/audio';

const dossiersByUrl = new Map(PROJECTS_DATA.map((project, rank) => [project.githubUrl.toLowerCase(), { ...project, rank }]));

function getDossiers(repositories) {
  const byUrl = new Map(repositories.map(repo => [repo.url.toLowerCase(), repo]));
  for (const [url, project] of dossiersByUrl) {
    if (!byUrl.has(url)) byUrl.set(url, { name: project.id, url: project.githubUrl });
  }

  return [...byUrl.entries()].map(([url, repo]) => {
    const project = dossiersByUrl.get(url);
    return {
      id: repo.name,
      title: repo.name,
      category: 'Other repositories',
      color: '#2ee6d6',
      rank: Infinity,
      ...project,
      summary: project?.summary ?? repo.description,
      techStack: project?.techStack ?? (repo.language ? [repo.language] : []),
      githubUrl: repo.url,
      demoUrl: project?.demoUrl ?? repo.homepage,
      demoLabel: project?.demoUrl ? project.demoLabel : (repo.homepage ? 'Live demo' : undefined),
      language: repo.language,
      pushed: repo.pushed,
      stars: repo.stars,
      fork: repo.fork,
      archived: repo.archived,
      searchText: [repo.name, repo.description, repo.language, project?.title, project?.summary, ...(project?.techStack ?? [])].join(' ').toLowerCase(),
    };
  });
}

const byPush = (a, b) => (b.pushed ?? '').localeCompare(a.pushed ?? '');
const comparators = {
  featured: (a, b) => a.rank - b.rank || byPush(a, b),
  recent: byPush,
  alphabetical: (a, b) => a.title.localeCompare(b.title),
};

export default function MissionsGrid({ onSelectMission }) {
  const { status, repositories } = useGitHubProjects();
  const dossiers = useMemo(() => getDossiers(status === 'live' ? repositories : JSON.parse(catalog)), [status, repositories]);
  const categories = [...new Set(dossiers.map(project => project.category))].sort();
  const languages = [...new Set(dossiers.map(project => project.language).filter(Boolean))].sort();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [language, setLanguage] = useState('');
  const [sort, setSort] = useState('featured');
  const search = query.trim().toLowerCase();
  const results = dossiers.filter(project => (
    (!category || project.category === category) &&
    (!language || project.language === language) &&
    project.searchText.includes(search)
  )).sort(comparators[sort]);

  return (
    <section className="sec" id="missions" aria-labelledby="missions-title">
      <div className="archive-library-inner">
        <div className="sec-head reveal dossier-title">
          <span className="kicker kicker-hot">Pune City Heists &amp; Contracts</span>
          <h1 id="missions-title" className="display">Mission <em>Dossiers</em></h1>
          <p>Explore the projects, code, and available demos.</p>
        </div>

        <div id="repository-list" className="archive-controls" tabIndex={-1}>
          <label className="archive-search">
            <span>Search projects</span>
            <span className="archive-search-field">
              <Search size={18} aria-hidden="true" />
              <input type="search" value={query} onChange={event => setQuery(event.target.value)}
                placeholder="Name, stack, or keyword" />
            </span>
          </label>
          <label>
            <span>Category</span>
            <select value={category} onChange={event => setCategory(event.target.value)}>
              <option value="">All categories</option>
              {categories.map(name => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label>
            <span>Language</span>
            <select value={language} onChange={event => setLanguage(event.target.value)}>
              <option value="">All languages</option>
              {languages.map(name => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label>
            <span>Sort by</span>
            <select value={sort} onChange={event => setSort(event.target.value)}>
              <option value="featured">Featured first</option>
              <option value="recent" disabled={status !== 'live'}>Recent pushes</option>
              <option value="alphabetical">Name A–Z</option>
            </select>
          </label>
        </div>
        <p className="archive-results" role="status">{results.length} of {dossiers.length} projects
          {status === 'loading' && ' · Loading GitHub activity…'}
          {status === 'unavailable' && ' · GitHub activity unavailable'}</p>

        {results.length ? (
          <div className="archive-grid">
            {results.map(project => {
              const visibleStack = project.techStack.slice(0, 4);
              return (
                <article key={project.githubUrl} className="card reveal project-card"
                  style={{ '--dossier-accent': project.color }}>
                  <div className="dossier-card-content">
                    <div className="dossier-card-meta">
                      <span>{project.badge ?? project.language ?? 'GitHub project'}</span>
                      {project.fork && <span>Fork</span>}
                      {project.archived && <span>Archived</span>}
                      {typeof project.stars === 'number' && <span>★ {project.stars.toLocaleString()} stars</span>}
                      {project.pushed && <time dateTime={project.pushed}>Pushed {formatGitHubDate(project.pushed)}</time>}
                    </div>
                    <h2 className="dossier-card-title">{project.title}</h2>
                    {project.subtitle && <p className="dossier-card-subtitle">{project.subtitle}</p>}
                    {project.summary && <p className="dossier-card-summary">{project.summary}</p>}
                    {(visibleStack.length > 1 || (project.badge && visibleStack.length > 0)) && (
                      <ul className="dossier-tags" aria-label="Technologies">
                        {visibleStack.map(tech => <li key={tech}>{tech}</li>)}
                        {project.techStack.length > 4 && <li>+{project.techStack.length - 4}</li>}
                      </ul>
                    )}
                  </div>

                  <div className="project-card-actions">
                    <a className="btn btn-glass btn-sm" href={project.githubUrl} target="_blank" rel="noreferrer"
                      aria-label={`GitHub repository for ${project.title}`}>
                      <GithubIcon className="w-4 h-4" /> GitHub
                    </a>
                    {project.demoLabel === 'Live demo' && (
                      <a className="btn btn-glass btn-sm" href={project.demoUrl} target="_blank" rel="noreferrer">Demo</a>
                    )}
                    <button className="btn btn-hot btn-sm" type="button"
                      aria-label={`Open dossier for ${project.title}`}
                      onClick={() => { audioManager.playClick(); onSelectMission(project); }}>
                      Open dossier <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="archive-empty">No projects match. Try a different search or filter.</p>
        )}
      </div>
    </section>
  );
}
