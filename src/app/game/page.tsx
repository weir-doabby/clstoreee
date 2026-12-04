'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { Check, Copy, Gift, Volume2, VolumeX } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { UserVoucher } from '@/types/store';

interface PrizeSegment {
  label: string;
  code?: string;
  amountLabel: string;
  discountPercent?: number;
  discountFixed?: number;
  colorClass: string;
  isEmpty?: boolean;
}

const SEGMENTS: PrizeSegment[] = [
  {
    label: '۲۰٪ تخفیف',
    code: 'SHIKSHO20',
    amountLabel: '۲۰٪ تخفیف سفارش اول',
    discountPercent: 20,
    colorClass: 'wh-g0',
  },
  {
    label: 'شانس بعدی!',
    amountLabel: 'این بار پوچ بود',
    colorClass: 'wh-e0',
    isEmpty: true,
  },
  {
    label: '۵۰۰ ه.ت هدیه',
    code: 'OFF500',
    amountLabel: '۵۰۰٬۰۰۰ تومان اعتبار هدیه',
    discountFixed: 500_000,
    colorClass: 'wh-g1',
  },
  {
    label: '۱۵٪ تخفیف',
    code: 'SHIKSHO15',
    amountLabel: '۱۵٪ تخفیف ویژه شیک‌شو',
    discountPercent: 15,
    colorClass: 'wh-g2',
  },
  {
    label: 'پوچ!',
    amountLabel: 'دوباره امتحان کن',
    colorClass: 'wh-e1',
    isEmpty: true,
  },
  {
    label: '۱۰٪ تخفیف',
    code: 'WELCOME10',
    amountLabel: '۱۰٪ تخفیف روی کل سبد',
    discountPercent: 10,
    colorClass: 'wh-g3',
  },
];

export default function GamePage() {
  const { claimGamePrize, showToast } = useStore();
  const [mode, setMode] = useState<'wheel' | 'boxes'>('wheel');
  const [soundOn, setSoundOn] = useState(true);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [wonPrize, setWonPrize] = useState<PrizeSegment | null>(null);
  const [openedBox, setOpenedBox] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playTick = (freq = 620) => {
    if (!soundOn || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      gain.gain.value = 0.04;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch {
      // ignore audio context block
    }
  };

  const spinWheel = () => {
    if (spinning) return;
    setWonPrize(null);
    setSpinning(true);

    // Pick a winning segmentweighted toward real prizes
    const winPool = [0, 2, 3, 5, 0, 3];
    const pickedIdx = winPool[Math.floor(Math.random() * winPool.length)];
    const segAngle = 360 / SEGMENTS.length;
    const targetSliceCenter = pickedIdx * segAngle + segAngle / 2;
    const extraSpins = 360 * 5;
    const finalDeg = rotation + extraSpins + (360 - (rotation % 360)) + (360 - targetSliceCenter);

    setRotation(finalDeg);

    let ticks = 0;
    const iv = window.setInterval(() => {
      playTick(540 + (ticks % 3) * 80);
      ticks++;
      if (ticks > 16) window.clearInterval(iv);
    }, 200);

    window.setTimeout(() => {
      window.clearInterval(iv);
      setSpinning(false);
      const prize = SEGMENTS[pickedIdx];
      setWonPrize(prize);
      if (prize.code) {
        const voucher: UserVoucher = {
          code: prize.code,
          title: `هدیه گردونه شانس (${prize.label})`,
          amountLabel: prize.amountLabel,
          discountPercent: prize.discountPercent,
          discountFixed: prize.discountFixed,
          expiresAt: 'تا ۷ روز دیگر',
          source: 'wheel',
        };
        claimGamePrize(voucher);
        playTick(880);
      }
    }, 3900);
  };

  const openMysteryBox = (idx: number) => {
    if (openedBox !== null) return;
    setOpenedBox(idx);
    const prize = SEGMENTS[idx === 1 ? 0 : idx === 0 ? 2 : 3];
    playTick(760);
    window.setTimeout(() => {
      setWonPrize(prize);
      if (prize.code) {
        claimGamePrize({
          code: prize.code,
          title: `هدیه جعبه شانس (${prize.label})`,
          amountLabel: prize.amountLabel,
          discountPercent: prize.discountPercent,
          discountFixed: prize.discountFixed,
          expiresAt: 'تا ۷ روز دیگر',
          source: 'box',
        });
      }
    }, 450);
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore
    }
    setCopied(true);
    showToast(`کد ${code} کپی شد و در حساب کاربری ذخیره گردید`);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const sliceAngle = 360 / SEGMENTS.length;

  return (
    <main className={`bx-page ${mode === 'wheel' ? 'wh-page' : ''}`}>
      <div className="bx-aurora" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className="bx-stage">
        {/* Mode Switcher */}
        <div className="mb-4 inline-flex rounded-full border border-white/25 bg-black/15 p-1 text-xs font-medium backdrop-blur-md">
          <button
            type="button"
            className={`rounded-full px-4 py-1.5 transition ${
              mode === 'wheel' ? 'bg-white text-[#111]' : 'text-current opacity-80'
            }`}
            onClick={() => {
              setMode('wheel');
              setWonPrize(null);
              setOpenedBox(null);
            }}
          >
            گردونه هدیه
          </button>
          <button
            type="button"
            className={`rounded-full px-4 py-1.5 transition ${
              mode === 'boxes' ? 'bg-white text-[#111]' : 'text-current opacity-80'
            }`}
            onClick={() => {
              setMode('boxes');
              setWonPrize(null);
              setOpenedBox(null);
            }}
          >
            جعبه‌های شانس
          </button>
        </div>

        {mode === 'wheel' ? (
          <>
            <button
              type="button"
              className="wh-sound"
              aria-label={soundOn ? 'بی‌صدا کردن' : 'روشن کردن صدا'}
              onClick={() => setSoundOn((s) => !s)}
            >
              {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>

            <h1>گردونه هدیه شیک‌شو</h1>
            <p className="bx-sub">شانس خودت را برای دریافت کد تخفیف امتحان کن</p>

            <div className={`wh-wrap ${spinning ? 'is-spinning' : ''} ${wonPrize ? 'is-won' : ''}`}>
              <div className="wh-pointer">
                <svg viewBox="0 0 40 48" fill="none">
                  <path
                    d="M20 46L6 18C2 10 8 2 20 2C32 2 38 10 34 18L20 46Z"
                    fill="#fff"
                    stroke="#22163f"
                    strokeWidth="3"
                  />
                </svg>
              </div>

              <svg
                viewBox="-110 -110 220 220"
                className="wh-wheel"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: spinning ? 'transform 3.8s cubic-bezier(0.16, 1, 0.2, 1)' : 'none',
                }}
              >
                <circle r="102" fill="#22163f" />
                {SEGMENTS.map((seg, i) => {
                  const startRad = ((i * sliceAngle - 90) * Math.PI) / 180;
                  const endRad = (((i + 1) * sliceAngle - 90) * Math.PI) / 180;
                  const x1 = 94 * Math.cos(startRad);
                  const y1 = 94 * Math.sin(startRad);
                  const x2 = 94 * Math.cos(endRad);
                  const y2 = 94 * Math.sin(endRad);
                  const midAngle = i * sliceAngle + sliceAngle / 2;

                  return (
                    <g key={i}>
                      <path
                        d={`M0,0 L${x1},${y1} A94,94 0 0,1 ${x2},${y2} Z`}
                        className={`wh-slice ${seg.colorClass}`}
                      />
                      <text
                        transform={`rotate(${midAngle}) translate(0, -60)`}
                        textAnchor="middle"
                        fontSize="10.5"
                        className={`wh-label ${seg.isEmpty ? 'is-empty' : ''}`}
                      >
                        {seg.label}
                      </text>
                    </g>
                  );
                })}

                {Array.from({ length: 12 }).map((_, i) => {
                  const rad = (i * 30 * Math.PI) / 180;
                  const cx = 98 * Math.cos(rad);
                  const cy = 98 * Math.sin(rad);
                  return (
                    <g key={i} className={`wh-lamp ${i % 2 === 1 ? 'is-b' : ''}`}>
                      <circle cx={cx} cy={cy} r="5" className="wh-glow" />
                      <circle cx={cx} cy={cy} r="3" className="wh-bulb" />
                    </g>
                  );
                })}
              </svg>

              <button
                type="button"
                disabled={spinning}
                className="wh-hub cursor-pointer"
                onClick={spinWheel}
              >
                {spinning ? '...' : 'بچرخان'}
              </button>
            </div>
          </>
        ) : (
          <>
            <h1>جعبه‌های هدیه</h1>
            <p className="bx-sub">یکی از سه جعبه را انتخاب کن و هدیه‌ات را باز کن</p>

            <div className="bx-row is-idle my-8">
              {[0, 1, 2].map((pos) => (
                <button
                  key={pos}
                  type="button"
                  data-pos={pos}
                  className={`bx-slot cursor-pointer ${pos === 1 ? 'is-front' : ''}`}
                  onClick={() => openMysteryBox(pos)}
                >
                  <span className="bx-scene flex items-center justify-center rounded-3xl border border-white/60 bg-white/55 p-6 shadow-xl backdrop-blur-md">
                    <Gift
                      size={56}
                      strokeWidth={1.4}
                      className={openedBox === pos ? 'scale-110 text-[var(--sale-color)] transition' : ''}
                    />
                  </span>
                </button>
              ))}
            </div>
          </>
        )}

        {wonPrize && (
          <div className="mx-auto mt-4 max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-5 text-[var(--text-primary)] shadow-2xl">
            <h2 className="text-lg font-semibold">
              {wonPrize.isEmpty ? 'این بار جایزه‌ای نبود!' : `هدیه تو: ${wonPrize.label}`}
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">{wonPrize.amountLabel}</p>

            {wonPrize.code && (
              <div className="bx-code mt-3 items-center justify-between rounded-xl border border-dashed border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-2">
                <b>{wonPrize.code}</b>
                <button
                  type="button"
                  onClick={() => handleCopyCode(wonPrize.code!)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[var(--brand)] px-3 py-1.5 text-xs font-medium text-[var(--bg-primary)]"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? 'کپی شد' : 'کپی کد'}</span>
                </button>
              </div>
            )}

            <div className="mt-4 flex flex-col gap-2">
              <Link
                href="/shop/"
                className="bx-btn rounded-xl bg-[var(--brand)] py-3 text-xs font-semibold text-[var(--bg-primary)]"
              >
                رفتن به فروشگاه
              </Link>
              <Link
                href="/my/gifts/"
                className="bx-btn bx-btn-2 rounded-xl border border-[var(--border)] py-2.5 text-xs"
              >
                دیدن هدیه در حساب من
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
