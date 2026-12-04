import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ISO10668:2010 Shiksho',
};

export default function IsoCertificatePage() {
  return (
    <main className="page-shell page-shell-narrow page-shell-nav-clear">
      <h1 className="cms-title">ISO10668:2010 Shiksho</h1>
      <article dir="rtl" lang="fa" className="cms-body">
        <div className="wp-page">
          <div className="cms-iso">
            <figure>
              <img
                decoding="async"
                loading="lazy"
                src="https://api.shiksho.co/media/content/2022/01/iso10668-2010-shiksho.jpg"
                alt="ISO 10668:2010 Shiksho"
                width={800}
                height={1132}
              />
            </figure>
          </div>
        </div>
      </article>
    </main>
  );
}
