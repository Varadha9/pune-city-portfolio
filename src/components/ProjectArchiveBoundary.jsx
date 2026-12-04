import { Component } from 'react';
import { githubProfile } from '../hooks/useGitHubProjects';

export default class ProjectArchiveBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <section className="sec archive-library-inner" id="repository-list" tabIndex={-1}>
        <h1 className="display">Mission Dossiers</h1>
        <p>The project archive could not load.</p>
        <a className="btn btn-glass" href={githubProfile + '?tab=repositories'}>Browse projects on GitHub</a>
      </section>
    );
  }
}
