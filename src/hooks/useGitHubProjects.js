import { useEffect, useState } from 'react';

export const githubProfile = 'https://github.com/Varadha9';
const api = 'https://api.github.com';

export async function fetchGitHub(path) {
  const response = await fetch(api + path, {
    headers: { Accept: 'application/vnd.github+json' },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error('GitHub returned ' + response.status);
  return response;
}

export function githubDate(value) {
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) && timestamp <= Date.now() ? new Date(timestamp).toISOString() : undefined;
}

const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });
export const formatGitHubDate = date => dateFormat.format(new Date(date));

function getHomepage(value) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

async function loadRepositories() {
  const repositories = [];
  let next = '/users/Varadha9/repos?per_page=100&sort=pushed';
  while (next) {
    const response = await fetchGitHub(next);
    const page = await response.json();
    if (!Array.isArray(page) || page.some(repo => !repo?.name)) throw new Error('Invalid GitHub repository data');

    repositories.push(...page.map(repo => ({
      name: repo.name,
      url: githubProfile + '/' + encodeURIComponent(repo.name),
      description: repo.description,
      language: repo.language,
      homepage: getHomepage(repo.homepage),
      pushed: githubDate(repo.pushed_at),
      stars: repo.stargazers_count,
      fork: repo.fork,
      archived: repo.archived,
    })));
    const nextUrl = response.headers.get('Link')?.match(/<([^>]+)>; rel="next"/)?.[1];
    next = nextUrl?.startsWith(api + '/')
      ? nextUrl.slice(api.length)
      : null;
  }
  return repositories;
}

let pending;

export default function useGitHubProjects() {
  const [state, setState] = useState({ status: 'loading', repositories: [] });

  useEffect(() => {
    let active = true;
    pending ??= loadRepositories().catch(error => {
      pending = undefined;
      throw error;
    });

    pending.then(
      repositories => { if (active) setState({ status: 'live', repositories }); },
      () => { if (active) setState({ status: 'unavailable', repositories: [] }); },
    );
    return () => { active = false; };
  }, []);

  return state;
}
