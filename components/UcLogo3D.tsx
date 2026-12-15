"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { UcLogoController } from "./uc-logo-scene";

export function UcLogo3D() {
  const container = useRef<HTMLDivElement>(null);
  const scene = useRef<UcLogoController | null>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    import("./uc-logo-scene")
      .then(({ createUcLogoScene }) => {
        if (cancelled || !container.current) return null;
        return createUcLogoScene(container.current);
      })
      .then(controller => {
        if (!controller) return;
        if (cancelled) { controller.dispose(); return; }
        scene.current = controller;
        setReady(true);
      })
      .catch(() => { if (!cancelled) setReady(false); });
    return () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (drag.current) {
      scene.current?.drag((event.clientX - drag.current.x) * 0.022, (event.clientY - drag.current.y) * 0.015);
      drag.current = { x: event.clientX, y: event.clientY };
      return;
    }
    if (!ready || event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const x = ((event.clientX - box.left) / box.width) * 2 - 1;
    const y = ((event.clientY - box.top) / box.height) * 2 - 1;
    scene.current?.hover(Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y)));
  };

  const endDrag = () => {
    if (!drag.current) return;
    drag.current = null;
    scene.current?.endDrag();
  };

  return (
    <div
      className="uc-logo-3d"
      role="group"
      aria-label="Interactive 3D University of Cebu logo"
      aria-describedby="uc-logo-help"
      tabIndex={ready ? 0 : -1}
      aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home"
      onKeyDown={event => {
        const direction: Record<string, [number, number]> = {
          ArrowLeft: [-0.35, 0],
          ArrowRight: [0.35, 0],
          ArrowUp: [0, -0.18],
          ArrowDown: [0, 0.18],
        };
        if (direction[event.key]) { event.preventDefault(); scene.current?.turn(...direction[event.key]); }
        if (event.key === "Home") { event.preventDefault(); scene.current?.reset(); }
      }}
      onPointerDown={event => {
        if (!ready) return;
        drag.current = { x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
        scene.current?.startDrag();
      }}
      onPointerMove={handleMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={() => { if (!drag.current) scene.current?.hover(0, 0); }}
      onDoubleClick={() => scene.current?.reset()}
    >
      <div className="uc-logo-canvas" ref={container} />
      {!ready && (
        <Image
          src="/images/university-of-cebu.jpg"
          width={122}
          height={108}
          alt="University of Cebu logo"
          sizes="(max-width: 767px) 82px, 100px"
        />
      )}
      <span id="uc-logo-help" className="sr-only">
        Drag to spin the 3D University of Cebu emblem, or use the arrow keys. Double-click or press Home to reset.
      </span>
    </div>
  );
}
