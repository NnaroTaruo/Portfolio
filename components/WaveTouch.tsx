"use client";

import { useState } from "react";
import { playEffect } from "@/lib/sound-effects";

export function WaveTouch() {
  const [splash, setSplash] = useState<{ x: number; y: number; id: number } | null>(null);

  return (
    <button type="button" className="wave-touch" aria-label="Splash in the waves" title="Splash in the waves"
      onClick={event => {
        playEffect("surf");
        const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
        setSplash({
          x: event.detail ? event.clientX - left : width / 2,
          y: event.detail ? event.clientY - top : height / 2,
          id: event.timeStamp,
        });
      }}>
      {splash && <svg key={splash.id} aria-hidden="true" style={{ left: splash.x, top: splash.y }}
        viewBox="-80 -50 160 100" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2">
        <ellipse rx="64" ry="15" />
        <ellipse rx="48" ry="10" />
        <path d="m-21-14-7-5m16-3-4-9m17 4 2-11m13 18 7-8m2 16 10-4" strokeWidth="3" />
      </svg>}
    </button>
  );
}
