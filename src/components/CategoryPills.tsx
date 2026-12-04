'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { HOME_CATEGORY_PILLS } from '@/data/storefront';
import { CategoryPillIcon } from '@/components/Icons';

export function CategoryPills() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [thumbStyle, setThumbStyle] = useState<{ active: boolean; left: number; width: number }>({
    active: false,
    left: 0,
    width: 30,
  });

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    const update = () => {
      const overflow = el.scrollWidth > el.clientWidth + 4;
      if (!overflow) {
        setThumbStyle({ active: false, left: 0, width: 100 });
        return;
      }
      const ratio = el.clientWidth / el.scrollWidth;
      const width = Math.max(20, ratio * 100);
      const maxScroll = el.scrollWidth - el.clientWidth;
      const progress = maxScroll > 0 ? Math.abs(el.scrollLeft) / maxScroll : 0;
      const left = (100 - width) * (1 - progress);
      setThumbStyle({ active: true, left, width });
    };

    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <nav
      aria-label="دسته‌ها"
      className="home-pills"
      style={{ '--pill-cols': HOME_CATEGORY_PILLS.length } as React.CSSProperties}
    >
      <div ref={rowRef} className="home-pills-row">
        {HOME_CATEGORY_PILLS.map((pill) => (
          <Link key={pill.key} className="home-pill" href={pill.href}>
            <CategoryPillIcon kind={pill.key} />
            <span>{pill.label}</span>
          </Link>
        ))}
      </div>

      <div
        className="home-pills-track"
        data-on={thumbStyle.active ? 'true' : 'false'}
        aria-hidden="true"
      >
        <div
          className="home-pills-thumb"
          style={
            thumbStyle.active
              ? {
                  width: `${thumbStyle.width}%`,
                  transform: `translateX(${thumbStyle.left}%)`,
                }
              : undefined
          }
        />
      </div>
    </nav>
  );
}
