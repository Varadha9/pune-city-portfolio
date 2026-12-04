import { useState } from 'react';
import TopNav from './hud/TopNav';
import BurnerPhone from './sections/BurnerPhone';
import CheatCodeConsole from './eastereggs/CheatCodeConsole';
import ProjectArchiveBoundary from './ProjectArchiveBoundary';
import MissionsGrid from './sections/MissionsGrid';
import MissionModal from './sections/MissionModal';
import usePortfolioHud from '../hooks/usePortfolioHud';

export default function ProjectArchive() {
  const { isTurbo, notice, navProps, phoneProps, consoleProps } = usePortfolioHud();
  const [selectedMission, setSelectedMission] = useState(null);

  return (
    <>
      <a className="archive-skip" href="#repository-list">Skip to project filters</a>
      <TopNav {...navProps} isProjects />
      <div className={`toast-bar${notice ? ' show' : ''}`} role="status">{notice}</div>

      <ProjectArchiveBoundary>
        <main className={`archive-page${isTurbo ? ' archive-turbo' : ''}`}>
          <MissionsGrid onSelectMission={setSelectedMission} />
        </main>

        <MissionModal mission={selectedMission} onClose={() => setSelectedMission(null)} />
      </ProjectArchiveBoundary>
      <BurnerPhone {...phoneProps} isProjects />
      <CheatCodeConsole {...consoleProps} />
    </>
  );
}
