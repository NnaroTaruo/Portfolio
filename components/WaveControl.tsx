"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

const Waves = createContext({ paused: false, toggle: () => {} });

export function WaveMotion({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  return (
    <Waves.Provider value={{ paused, toggle: () => setPaused(current => !current) }}>
      {children}
    </Waves.Provider>
  );
}

export function useWavesPaused() {
  return useContext(Waves).paused;
}

export function WaveControl() {
  const { paused, toggle } = useContext(Waves);
  const action = paused ? "Resume wave animations" : "Pause wave animations";
  return (
    <button type="button" className="wave-control" data-paused={paused} onClick={toggle} aria-label={action} title={action}>
      <svg width="30" height="30" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
        <circle cx="16" cy="16" r="14" stroke="currentColor" fill="var(--ground)" strokeWidth="1.5" />
        <path d={paused ? "M12 9L23 16L12 23Z" : "M11 10h3v12h-3ZM18 10h3v12h-3Z"} />
      </svg>
    </button>
  );
}
