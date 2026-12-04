'use client';

import React from 'react';
import { Truck } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatToman } from '@/lib/format';

export function FreeShippingMeter() {
  const { freeShippingProgress, freeShippingRemaining } = useStore();
  const isFree = freeShippingRemaining <= 0;

  return (
    <div className={`fsm ${isFree ? 'is-won' : ''}`}>
      <div className="fsm-inner">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
          <span className="flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
            <Truck size={15} className="fsm-truck text-[var(--text-primary)]" />
            {isFree ? (
              <span className="fsm-free text-[var(--success)]">
                ارسال این سفارش رایگان است!
              </span>
            ) : (
              <span>
                فقط{' '}
                <strong className="font-semibold">
                  {formatToman(freeShippingRemaining)}
                </strong>{' '}
                تا ارسال رایگان
              </span>
            )}
          </span>
        </div>
        <div className="fsm-track h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-tertiary)]">
          <div
            className={`fsm-fill h-full rounded-full transition-all duration-500 ${
              isFree ? 'bg-[var(--success)]' : 'bg-[var(--brand)]'
            }`}
            style={{ width: `${freeShippingProgress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
