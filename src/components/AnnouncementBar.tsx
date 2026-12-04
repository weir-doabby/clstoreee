'use client';

import React, { useEffect, useState } from 'react';
import { ANNOUNCEMENT_CONFIG } from '@/data/storefront';

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<'in' | 'out'>('in');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || ANNOUNCEMENT_CONFIG.messages.length <= 1) return;
    let outTimer: number;
    const iv = window.setInterval(() => {
      setPhase('out');
      outTimer = window.setTimeout(() => {
        setIndex((i) => (i + 1) % ANNOUNCEMENT_CONFIG.messages.length);
        setPhase('in');
      }, 240);
    }, ANNOUNCEMENT_CONFIG.speed * 1000);

    return () => {
      window.clearInterval(iv);
      window.clearTimeout(outTimer);
    };
  }, [paused]);

  const msg = ANNOUNCEMENT_CONFIG.messages[index] || ANNOUNCEMENT_CONFIG.messages[0];

  return (
    <>
      <style>{`:root{--ticker-space:24px}`}</style>
      <div
        className="announcement-bar"
        style={{
          background: ANNOUNCEMENT_CONFIG.bg,
          color: ANNOUNCEMENT_CONFIG.color,
          fontSize: `${ANNOUNCEMENT_CONFIG.size}px`,
          height: '24px',
        }}
        aria-hidden="false"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="announcement-bar-inner" aria-live="polite">
          <p className={`announcement-bar-text is-${phase}`}>{msg}</p>
        </div>
      </div>
    </>
  );
}
