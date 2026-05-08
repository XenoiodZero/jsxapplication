import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import StatusBar from './components/StatusBar';
import ArtifactRunner from './components/ArtifactRunner';
import { setCurrentArtifact } from './lib/storage';

export default function App() {
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    setCurrentArtifact(selected);
  }, [selected]);

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex min-h-0 flex-1">
        <Sidebar selected={selected} onSelect={setSelected} />
        <main className="flex min-h-0 flex-1 flex-col bg-shell-bg">
          <ArtifactRunner artifactId={selected} />
        </main>
      </div>
      <StatusBar artifactId={selected} />
    </div>
  );
}
