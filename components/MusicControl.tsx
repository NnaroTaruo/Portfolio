"use client";

import { useState } from "react";
import { Icon } from "./Icon";

export function MusicControl() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const toggle = () => {
    setOpen(current => {
      if (current) setLoaded(false);
      return !current;
    });
  };
  return <div className="music-control">
    <button type="button" className="music-toggle" aria-expanded={open} aria-controls="music-panel" onClick={toggle}><Icon name="music" /><span>Music <span className="muted">/ Counterfeit Love</span></span><svg aria-hidden="true" width="12" height="12" viewBox="0 0 16 16" className={open ? "chevron open" : "chevron"}><path d="m3 10 5-5 5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button>
    {open && <div id="music-panel" className="music-panel">
      {loaded ? <iframe src="https://open.spotify.com/embed/track/4SKsXuBZQXNH870Zp6TvYI?theme=0" title="Play Counterfeit Love by Rebelution on Spotify" allow="encrypted-media; fullscreen; picture-in-picture" loading="lazy" /> : <button type="button" className="button primary" onClick={() => setLoaded(true)}>Play · Counterfeit Love</button>}
      <a href="https://open.spotify.com/track/4SKsXuBZQXNH870Zp6TvYI" target="_blank" rel="noopener noreferrer">Open in Spotify</a>
    </div>}
  </div>;
}
