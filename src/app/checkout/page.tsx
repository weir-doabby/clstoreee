'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CreditCard, MapPin, ShieldCheck } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { IRAN_PROVINCES } from '@/data/storefront';
import { formatToman, toPersianDigits } from '@/lib/format';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    subtotal,
    discountAmount,
    shippingCost,
    total,
    addresses,
    addAddress,
    placeOrder,
    user,
  } = useStore();

  const [selectedAddrId, setSelectedAddrId] = useState<string>(addresses[0]?.id || 'new');
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [mobile, setMobile] = useState(user?.mobile || '');
  const [province, setProvince] = useState('تهران');
  const [city, setCity] = useState('تهران');
  const [streetAddress1, setStreetAddress1] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <main className="page-shell page-shell-narrow page-shell-nav-clear">
        <div className="empty-state">
          <h1 className="empty-state-title">سبد خرید شما برای تسویه خالی است</h1>
          <p className="empty-state-desc">ابتدا محصولی به سبد خرید اضافه کنید.</p>
          <Link
            href="/shop/"
            className="btn-cta empty-state-cta inline-flex items-center justify-center rounded-2xl bg-[var(--cta-bg)] text-sm font-semibold text-[var(--cta-fg)]"
          >
            مشاهده فروشگاه
          </Link>
        </div>
      </main>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    let chosen = addresses.find((a) => a.id === selectedAddrId);
    if (!chosen || selectedAddrId === 'new') {
      if (!firstName.trim() || !lastName.trim() || !mobile.trim() || !city.trim() || !streetAddress1.trim()) {
        setError('لطفاً تمام فیلدهای ستاره‌دار آدرس گیرنده را تکمیل کنید.');
        return;
      }
      if (postalCode.trim() && !/^\d{10}$/.test(postalCode.trim())) {
        setError('کد پستی باید دقیقاً ۱۰ رقم بدون خط تیره باشد.');
        return;
      }
      chosen = addAddress({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        mobile: mobile.trim(),
        province,
        city: city.trim(),
        streetAddress1: streetAddress1.trim(),
        postalCode: postalCode.trim() || undefined,
      });
    }

    if (!acceptTerms) {
      setError('پذیرش قوانین و مقررات برای ثبت سفارش الزامی است.');
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      placeOrder(chosen!);
      router.push('/order-received/');
    }, 600);
  };

  return (
    <main className="page-shell page-shell-checkout page-shell-nav-clear gap-6">
      <div className="checkout-top flex items-center justify-between border-b border-[var(--border)] pb-3">
        <h1 className="text-xl font-medium sm:text-2xl">تکمیل خرید و ارسال</h1>
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--success)]">
          <ShieldCheck size={15} />
          <span>درگاه پرداخت امن</span>
        </span>
      </div>

      <form onSubmit={handleSubmit} className="checkout-grid grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-7">
          {addresses.length > 0 && (
            <section className="rounded-2xl border border-[var(--border)] p-4">
              <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <MapPin size={16} />
                <span>انتخاب آدرس ذخیره‌شده</span>
              </h2>
              <div className="flex flex-col gap-2">
                {addresses.map((addr) => (
                  <label
                    key={addr.id}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-xs ${
                      selectedAddrId === addr.id
                        ? 'border-[var(--brand)] bg-[var(--bg-secondary)]/70'
                        : 'border-[var(--border)]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="savedAddr"
                      checked={selectedAddrId === addr.id}
                      onChange={() => setSelectedAddrId(addr.id)}
                      className="mt-1"
                    />
                    <div>
                      <p className="font-semibold">
                        {addr.firstName} {addr.lastName} — {addr.mobile}
                      </p>
                      <p className="mt-1 text-[var(--text-secondary)]">
                        استان {addr.province}، {addr.city}، {addr.streetAddress1}
                        {addr.postalCode ? ` · کد پستی ${addr.postalCode}` : ''}
                      </p>
                    </div>
                  </label>
                ))}
                <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[var(--border)] p-3 text-xs font-medium">
                  <input
                    type="radio"
                    name="savedAddr"
                    checked={selectedAddrId === 'new'}
                    onChange={() => setSelectedAddrId('new')}
                  />
                  <span>ثبت آدرس جدید</span>
                </label>
              </div>
            </section>
          )}

          {(selectedAddrId === 'new' || addresses.length === 0) && (
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-5">
              <h2 className="mb-4 text-sm font-semibold">مشخصات گیرنده و نشانی</h2>
              <div className="grid gap-3.5 sm:grid-cols-2">
                <label className="float-field">
                  <input
                    type="text"
                    required
                    placeholder=" "
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="float-input"
                  />
                  <span className="float-label">نام *</span>
                </label>

                <label className="float-field">
                  <input
                    type="text"
                    required
                    placeholder=" "
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="float-input"
                  />
                  <span className="float-label">نام خانوادگی *</span>
                </label>

                <label className="float-field sm:col-span-2">
                  <input
                    type="tel"
                    dir="ltr"
                    required
                    placeholder=" "
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="float-input text-left"
                  />
                  <span className="float-label">موبایل گیرنده *</span>
                </label>

                <label className="float-field">
                  <select
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className="float-select"
                  >
                    {IRAN_PROVINCES.map((pr) => (
                      <option key={pr} value={pr}>
                        {pr}
                      </option>
                    ))}
                  </select>
                  <span className="float-label">استان *</span>
                </label>

                <label className="float-field">
                  <input
                    type="text"
                    required
                    placeholder=" "
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="float-input"
                  />
                  <span className="float-label">شهر *</span>
                </label>

                <label className="float-field sm:col-span-2">
                  <input
                    type="text"
                    required
                    placeholder=" "
                    value={streetAddress1}
                    onChange={(e) => setStreetAddress1(e.target.value)}
                    className="float-input"
                  />
                  <span className="float-label">آدرس کامل (خیابان، کوچه، پلاک، واحد) *</span>
                </label>

                <label className="float-field sm:col-span-2">
                  <input
                    type="text"
                    dir="ltr"
                    placeholder=" "
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="float-input text-left"
                  />
                  <span className="float-label">کد پستی ۱۰ رقمی (اختیاری)</span>
                </label>
              </div>
            </section>
          )}

          <section className="rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-4">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
              <CreditCard size={16} />
              <span>روش ارسال و پرداخت</span>
            </h2>
            <div className="checkout-shipping-row flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/50 p-3 text-xs">
              <span>ارسال پیشتاز پستی (تحویل ۴ تا ۷ روز کاری)</span>
              <span className="font-semibold">
                {shippingCost === 0 ? 'رایگان' : formatToman(shippingCost)}
              </span>
            </div>

            <label className="checkout-terms-row mt-4 flex cursor-pointer items-center gap-2 text-xs text-[var(--text-secondary)]">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
              />
              <span>
                با{' '}
                <Link href="/terms/" className="underline underline-offset-4">
                  قوانین و مقررات شیک‌شو
                </Link>{' '}
                و{' '}
                <Link href="/rp/" className="underline underline-offset-4">
                  شرایط بازگشت کالا
                </Link>{' '}
                موافق هستم.
              </span>
            </label>

            {error && <p className="field-error mt-3 text-xs">{error}</p>}
          </section>
        </div>

        {/* SUMMARY ASIDE */}
        <aside className="checkout-aside lg:col-span-5">
          <div className="checkout-aside-summary rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]/40 p-5">
            <h2 className="mb-4 text-sm font-semibold">خلاصه سفارش</h2>
            <ul className="divide-y divide-[var(--border)]">
              {cart.map((c) => (
                <li key={c.key} className="flex items-center justify-between gap-3 py-2.5 text-xs">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={c.product.image}
                      alt={c.product.title}
                      className="h-12 w-9 rounded-md object-cover"
                    />
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">{c.product.title}</p>
                      <p className="text-[11px] text-[var(--text-muted)]">
                        {toPersianDigits(c.quantity)} عدد
                        {c.color ? ` · ${c.color}` : ''}
                        {c.size ? ` · ${c.size}` : ''}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-semibold">
                    {formatToman((c.product.price + (c.gift?.price || 0)) * c.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-[var(--border)] pt-4 text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">جمع سبد خرید</span>
                <span>{formatToman(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[var(--success)]">
                  <span>تخفیف</span>
                  <span>−{formatToman(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">ارسال پستی</span>
                <span>{shippingCost === 0 ? 'رایگان' : formatToman(shippingCost)}</span>
              </div>
              <div className="flex justify-between border-t border-[var(--border)] pt-2.5 text-sm font-semibold">
                <span>قابل پرداخت</span>
                <span>{formatToman(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-cta mt-5 flex h-12 w-full items-center justify-center rounded-2xl bg-[var(--cta-bg)] text-sm font-semibold text-[var(--cta-fg)] disabled:opacity-60"
            >
              {submitting ? 'در حال ثبت سفارش...' : `پرداخت و ثبت سفارش · ${formatToman(total)}`}
            </button>
          </div>
        </aside>
      </form>
    </main>
  );
}
