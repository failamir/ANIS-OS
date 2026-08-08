import React from 'react';
import { OSProvider } from './context/OSContext';
import { Desktop } from './components/desktop/Desktop';
import { MenuBar } from './components/menubar/MenuBar';
import { Dock } from './components/dock/Dock';
import { MissionControl } from './components/missioncontrol/MissionControl';
import { Spotlight } from './components/spotlight/Spotlight';
import { ControlCenter } from './components/controlcenter/ControlCenter';
import { Launchpad } from './components/launchpad/Launchpad';

export default function App() {
  return (
    <OSProvider>
      <div className="w-screen h-screen overflow-hidden relative font-sans antialiased select-none">
        <MenuBar />
        <Desktop />
        <Dock />
        <MissionControl />
        <Spotlight />
        <ControlCenter />
        <Launchpad />
      </div>
    </OSProvider>
  );
}
