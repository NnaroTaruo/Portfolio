"use client";

import { useEffect, useState } from "react";
import { enableEffects, playEffect } from "@/lib/sound-effects";

const preference = "ronan:sound-effects";

// Native click activation covers mouse, touch and keyboard without sounding
// on focus, scrolling, typing or when the page first loads.
function onActivation(event: MouseEvent) {
  if (!event.isTrusted || !(event.target instanceof Element)) return;
  const item = event.target.closest<HTMLElement>("a[href], [data-note], [data-sound]");
  if (!item) return;
  if (item.dataset.note !== undefined) playEffect(Number(item.dataset.note));
  else playEffect(item.dataset.sound === "hello" ? "hello" : "tap");
}

export function SoundEffects() {
  const [enabled, setEnabled] = useState<boolean | null>(null);

  useEffect(() => {
    if (typeof window.AudioContext !== "function") return;
    let on = true;
    try {
      on = localStorage.getItem(preference) !== "off";
    } catch { /* Private browsing can block storage. */ }
    enableEffects(on);
    setEnabled(on);
    document.addEventListener("click", onActivation, true);
    return () => {
      document.removeEventListener("click", onActivation, true);
      enableEffects(false);
    };
  }, []);

  function toggle() {
    const on = !enabled;
    setEnabled(on);
    enableEffects(on);
    try {
      localStorage.setItem(preference, on ? "on" : "off");
    } catch { /* The setting still applies to this page. */ }
    if (on) playEffect("hello");
  }

  return (
    <button type="button" className="sound-toggle" aria-label="Sound effects" aria-pressed={!!enabled}
      disabled={enabled === null} title={enabled ? "Mute sound effects" : "Enable sound effects"} onClick={toggle}>
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" aria-hidden="true">
        <path d="M3 11h4l6-5v16l-6-5H3Z" fill="currentColor" />
        {enabled ? <>
          <path d="M17 11q2 3 0 6" stroke="var(--leaf)" />
          <path d="M20 8q5 6 0 12" stroke="var(--gold)" />
          <path d="M23 5q7 9 0 18" stroke="var(--coral)" />
        </> : <path d="m18 11 6 6m0-6-6 6" />}
      </svg>
      <span aria-hidden="true">Sound {enabled ? "on" : "off"}</span>
    </button>
  );
}
