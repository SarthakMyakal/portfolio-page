import { useEffect, useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Profile } from './components/Profile';
import { Projects } from './components/Projects';
import { Journey } from './components/Journey';
import { Capabilities } from './components/Capabilities';
import { Connect } from './components/Connect';
import { CommandTerminal } from './components/CommandTerminal';

export function App() {
  const [playgroundOpen, setPlaygroundOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTypingField =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPlaygroundOpen((prev) => !prev);
      } else if (e.key === '?' && !isTypingField) {
        e.preventDefault();
        setPlaygroundOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPlaygroundOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#111113] text-[#FBF7F0]">
      <CustomCursor />
      <Navbar onOpenPlayground={() => setPlaygroundOpen(true)} />

      <main>
        <Profile />
        <Projects />
        <Journey />
        <Capabilities />
      </main>

      <Connect onOpenPlayground={() => setPlaygroundOpen(true)} />
      <CommandTerminal open={playgroundOpen} onClose={() => setPlaygroundOpen(false)} />
    </div>
  );
}

export default App;
