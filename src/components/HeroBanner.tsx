'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { HERO_BANNERS } from '@/data/storefront';

export function HeroBanner() {
  const scrollPastHero = () => {
    const pills = document.querySelector('.home-magnet-rest');
    if (pills) {
      pills.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' });
    }
  };

  return (
    <div className="home-magnet-hero">
      {/* Mobile Hero */}
      <div className="md:hidden">
        <div
          data-hero="true"
          className="relative overflow-hidden bg-[var(--bg-secondary)]"
        >
          <div
            data-hero-box="true"
            className="hero-box-mobile relative min-h-[420px] md:h-[calc(100svh-var(--header-height))]"
          >
            <div
              className="absolute inset-0 transition-opacity duration-500 opacity-100"
              aria-hidden="false"
            >
              <Link
                href={HERO_BANNERS.mobile.href}
                data-active="true"
                aria-label={HERO_BANNERS.mobile.alt}
                className="pointer-events-auto absolute inset-0"
              >
                <img
                  src={HERO_BANNERS.mobile.image}
                  alt={HERO_BANNERS.mobile.alt}
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  draggable={false}
                />
              </Link>
            </div>
          </div>

          <button
            type="button"
            aria-label="ادامه صفحه"
            className="hero-scroll-cue"
            onClick={scrollPastHero}
          >
            <span className="hero-scroll-cue-bob">
              <ChevronDown size={22} strokeWidth={1.75} />
            </span>
          </button>
        </div>
      </div>

      {/* Desktop Hero */}
      <div className="hidden md:block">
        <div
          data-hero="true"
          className="relative overflow-hidden bg-[var(--bg-secondary)]"
        >
          <div
            data-hero-box="true"
            className="hero-box-mobile relative min-h-[420px] md:h-[calc(100svh-var(--header-height))]"
          >
            <div
              className="absolute inset-0 transition-opacity duration-500 opacity-100"
              aria-hidden="false"
            >
              <Link
                href={HERO_BANNERS.desktop.href}
                data-active="true"
                aria-label={HERO_BANNERS.desktop.alt}
                className="pointer-events-auto absolute inset-0"
              >
                <img
                  src={HERO_BANNERS.desktop.image}
                  alt={HERO_BANNERS.desktop.alt}
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  draggable={false}
                />
              </Link>
            </div>
          </div>

          <button
            type="button"
            aria-label="ادامه صفحه"
            className="hero-scroll-cue"
            onClick={scrollPastHero}
          >
            <span className="hero-scroll-cue-bob">
              <ChevronDown size={22} strokeWidth={1.75} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
