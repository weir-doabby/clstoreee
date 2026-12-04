'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Pause, Play, Plus } from 'lucide-react';
import { LookbookSet, Product } from '@/types/store';
import { useStore } from '@/context/StoreContext';
import { formatToman } from '@/lib/format';

const AUTOPLAY_DURATION_MS = 6500;

export function LookbookStage({
  sets,
  productsMap,
}: {
  sets: LookbookSet[];
  productsMap: Record<string, Product>;
}) {
  const { setQuickAddProduct } = useStore();
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [draggingDeltaX, setDraggingDeltaX] = useState<number | null>(null);
  const pointerStartX = useRef<number | null>(null);

  const count = sets.length;

  const goNext = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (!playing || count <= 1) return;
    const t = window.setTimeout(() => {
      goNext();
    }, AUTOPLAY_DURATION_MS);
    return () => window.clearTimeout(t);
  }, [activeIdx, playing, count, goNext]);

  const computeOffset = (idx: number): number => {
    let d = idx - activeIdx;
    const half = Math.floor(count / 2);
    if (d > half) d -= count;
    if (d < -half) d += count;
    return d;
  };

  const activeSet = sets[activeIdx];

  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button.set-arrow')) return;
    pointerStartX.current = e.clientX;
    setDraggingDeltaX(0);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    setDraggingDeltaX(e.clientX - pointerStartX.current);
  };

  const handlePointerUp = () => {
    if (pointerStartX.current === null) return;
    const dx = draggingDeltaX ?? 0;
    if (dx > 45) {
      goPrev();
      setPlaying(false);
    } else if (dx < -45) {
      goNext();
      setPlaying(false);
    }
    pointerStartX.current = null;
    setDraggingDeltaX(null);
  };

  return (
    <section className="set-slider" aria-label="در این ست">
      <div className="set-body">
        {/* Stage Column */}
        <div className="set-main">
          <div
            className={`set-stage is-live ${draggingDeltaX !== null ? 'is-dragging' : ''}`}
            data-count={count}
            role="group"
            aria-roledescription="اسلایدر"
            aria-label="در این ست"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                goNext();
                setPlaying(false);
              } else if (e.key === 'ArrowRight') {
                goPrev();
                setPlaying(false);
              }
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {sets.map((s, idx) => {
              const d = computeOffset(idx);
              const isFront = d === 0;
              const isFar = Math.abs(d) > 2;
              const zIndex = 20 - Math.abs(d);
              return (
                <button
                  key={s.id}
                  type="button"
                  className="set-fig"
                  style={
                    {
                      '--d': d,
                      zIndex,
                    } as React.CSSProperties
                  }
                  data-front={isFront ? '' : undefined}
                  data-far={isFar ? '' : undefined}
                  data-ready=""
                  aria-current={isFront ? 'true' : undefined}
                  aria-label={isFront ? `${s.label}، محصولات این ست` : `نمایش ${s.label}`}
                  onClick={() => {
                    if (!isFront) {
                      setActiveIdx(idx);
                      setPlaying(false);
                    }
                  }}
                >
                  <img
                    src={s.figureImage}
                    alt={s.label}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </button>
              );
            })}

            <button
              type="button"
              className="set-arrow set-arrow-next"
              aria-label="ست بعدی"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
                setPlaying(false);
              }}
            >
              <ChevronLeft size={22} strokeWidth={1.75} />
            </button>

            <button
              type="button"
              className="set-arrow set-arrow-prev"
              aria-label="ست قبلی"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
                setPlaying(false);
              }}
            >
              <ChevronRight size={22} strokeWidth={1.75} />
            </button>
          </div>

          {/* Segment Bars + Pause/Play */}
          <div className="set-bar">
            <div className="set-segs">
              {sets.map((s, idx) => {
                const isActive = idx === activeIdx;
                const isDone = idx < activeIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    className="set-seg cursor-pointer"
                    aria-label={`نمایش ${s.label}`}
                    onClick={() => {
                      setActiveIdx(idx);
                    }}
                  >
                    <span className="set-seg-line">
                      {isDone && (
                        <span className="set-seg-fill" style={{ transform: 'scaleX(1)' }} />
                      )}
                      {isActive && (
                        <span
                          key={`${activeIdx}-${playing ? 'play' : 'pause'}`}
                          className={`set-seg-fill ${playing ? 'is-timed' : ''}`}
                          style={
                            playing
                              ? { animationDuration: `${AUTOPLAY_DURATION_MS}ms` }
                              : { transform: 'scaleX(0.35)' }
                          }
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="set-bar-toggle"
              aria-label={playing ? 'توقف اسلایدر' : 'پخش خودکار'}
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? (
                <Pause size={15} fill="currentColor" strokeWidth={1.75} />
              ) : (
                <Play size={15} fill="currentColor" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {/* Look Items Pane */}
        <div className="set-pane" dir="rtl">
          <div className="set-pane-head">
            <h2 className="set-pane-title">در این ست</h2>
          </div>

          <div key={activeSet.id} className="set-panel">
            <ul className="set-items">
              {activeSet.items.map((slug) => {
                const item = productsMap[slug];
                if (!item) return null;
                return (
                  <li key={slug} className="set-item">
                    <Link
                      className="set-item-photo"
                      tabIndex={-1}
                      aria-hidden="true"
                      href={`/product/${item.slug}/`}
                    >
                      <img
                        src={item.image}
                        alt=""
                        width={160}
                        height={200}
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>

                    <div className="set-item-text">
                      <Link className="set-item-name" href={`/product/${item.slug}/`}>
                        {item.title}
                      </Link>
                      <span className="set-item-price">{formatToman(item.price)}</span>
                    </div>

                    <button
                      type="button"
                      className="set-item-add pressable-icon"
                      aria-label={`انتخاب رنگ و سایز ${item.title} و افزودن به سبد خرید`}
                      onClick={() => setQuickAddProduct(item)}
                    >
                      <Plus size={18} strokeWidth={1.75} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
