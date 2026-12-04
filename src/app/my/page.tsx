'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Bell,
  Cake,
  ChevronLeft,
  Gift,
  Heart,
  LogOut,
  MapPin,
  Package,
  Sparkles,
  User as UserIcon,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { toPersianDigits } from '@/lib/format';

export default function AccountHomePage() {
  const {
    user,
    logoutUser,
    orders,
    vouchers,
    wishlist,
    notifications,
    updateUserProfile,
    showToast,
    mounted,
  } = useStore();

  const [bdayYear, setBdayYear] = useState('1376');
  const [bdayMonth, setBdayMonth] = useState('7');
  const [bdayDay, setBdayDay] = useState('14');
  const [bdayOpen, setBdayOpen] = useState(false);

  if (!mounted) {
    return <main className="page-shell page-shell-narrow" />;
  }

  if (!user) {
    return (
      <main className="page-shell page-shell-narrow page-shell-nav-clear">
        <div className="empty-state">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--bg-secondary)]">
            <UserIcon size={28} />
          </div>
          <h1 className="empty-state-title">حساب کاربری شیک‌شو</h1>
          <p className="empty-state-desc">
            برای مشاهده سفارش‌ها، کارت‌های هدیه و تخفیف‌ها وارد حساب کاربری خود شوید.
          </p>
          <Link
            href="/sign-in/"
            className="btn-cta empty-state-cta inline-flex items-center justify-center rounded-2xl bg-[var(--cta-bg)] text-sm font-semibold text-[var(--cta-fg)]"
          >
            ورود یا ثبت‌نام
          </Link>
        </div>
      </main>
    );
  }

  const paidOrdersCount = orders.length;
  const tier =
    paidOrdersCount >= 5 ? 'VIP طلایی' : paidOrdersCount >= 2 ? 'نقره ای' : 'عضو تازه';
  const unreadNotifs = notifications.filter((n) => !n.read).length;

  return (
    <main className="page-shell page-my-account page-shell-nav-clear gap-6">
      <div className="account-home-grid grid gap-6 lg:grid-cols-12">
        {/* Profile Aside */}
        <aside className="lg:col-span-4">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--bg-secondary)]/50 p-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--brand)] text-lg font-bold text-[var(--bg-primary)]">
                {user.firstName.slice(0, 1)}
              </div>
              <div>
                <h1 className="text-base font-semibold">
                  {user.firstName} {user.lastName}
                </h1>
                <p className="text-xs text-[var(--text-muted)]" dir="ltr">
                  {user.mobile}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-xs">
              <span className="flex items-center gap-1.5 font-medium">
                <Sparkles size={14} />
                <span>سطح وفاداری: {tier}</span>
              </span>
              <span className="text-[var(--text-muted)]">
                {toPersianDigits(paidOrdersCount)} سفارش
              </span>
            </div>

            {/* Birthday Card */}
            <div className="bday-banner mt-3 rounded-2xl border border-[var(--border)] bg-gradient-to-l from-[#fde2e4]/60 to-[#dfe7fd]/60 p-3.5 text-xs text-[#111]">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-semibold">
                  <Cake size={15} />
                  <span>تاریخ تولد و هدیه</span>
                </span>
                <button
                  type="button"
                  onClick={() => setBdayOpen((b) => !b)}
                  className="underline underline-offset-4"
                >
                  {user.birthdayShamsi ? 'ویرایش' : 'ثبت تاریخ'}
                </button>
              </div>
              {user.birthdayShamsi && !bdayOpen && (
                <p className="mt-1.5 text-[11px] opacity-80">
                  {toPersianDigits(user.birthdayShamsi.year)}/
                  {toPersianDigits(user.birthdayShamsi.month)}/
                  {toPersianDigits(user.birthdayShamsi.day)}
                </p>
              )}
              {bdayOpen && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <input
                    type="number"
                    placeholder="سال (۱۳۷۶)"
                    value={bdayYear}
                    onChange={(e) => setBdayYear(e.target.value)}
                    className="w-20 rounded-lg border border-black/15 bg-white px-2 py-1 text-center text-xs"
                  />
                  <input
                    type="number"
                    placeholder="ماه"
                    min={1}
                    max={12}
                    value={bdayMonth}
                    onChange={(e) => setBdayMonth(e.target.value)}
                    className="w-14 rounded-lg border border-black/15 bg-white px-2 py-1 text-center text-xs"
                  />
                  <input
                    type="number"
                    placeholder="روز"
                    min={1}
                    max={31}
                    value={bdayDay}
                    onChange={(e) => setBdayDay(e.target.value)}
                    className="w-14 rounded-lg border border-black/15 bg-white px-2 py-1 text-center text-xs"
                  />
                  <button
                    type="button"
                    className="rounded-lg bg-[#111] px-3 py-1 text-white"
                    onClick={() => {
                      updateUserProfile({
                        birthdayShamsi: {
                          year: Number(bdayYear) || 1375,
                          month: Number(bdayMonth) || 1,
                          day: Number(bdayDay) || 1,
                        },
                      });
                      setBdayOpen(false);
                      showToast('تاریخ تولد ذخیره شد');
                    }}
                  >
                    ذخیره
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                logoutUser();
                showToast('از حساب کاربری خارج شدید.');
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] py-2.5 text-xs font-medium text-[var(--sale-color)] hover:bg-[var(--sale-bg)]"
            >
              <LogOut size={14} />
              <span>خروج از حساب</span>
            </button>
          </div>
        </aside>

        {/* Main Navigation Cards */}
        <section className="flex flex-col gap-3 lg:col-span-8">
          <Link
            href="/my/orders/"
            className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-4 transition hover:bg-[var(--bg-secondary)]"
          >
            <div className="flex items-center gap-3">
              <Package size={20} />
              <div>
                <p className="text-sm font-semibold">سفارش‌های من</p>
                <p className="text-xs text-[var(--text-muted)]">
                  پیگیری مرسوله و مشاهده فاکتورها ({toPersianDigits(orders.length)} سفارش)
                </p>
              </div>
            </div>
            <ChevronLeft size={18} />
          </Link>

          <Link
            href="/my/gifts/"
            className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-4 transition hover:bg-[var(--bg-secondary)]"
          >
            <div className="flex items-center gap-3">
              <Gift size={20} />
              <div>
                <p className="text-sm font-semibold">کارت هدیه و کدهای تخفیف</p>
                <p className="text-xs text-[var(--text-muted)]">
                  {toPersianDigits(vouchers.filter((v) => !v.used).length)} کد فعال در حساب شما
                </p>
              </div>
            </div>
            <ChevronLeft size={18} />
          </Link>

          <Link
            href="/wishlist/"
            className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-4 transition hover:bg-[var(--bg-secondary)]"
          >
            <div className="flex items-center gap-3">
              <Heart size={20} />
              <div>
                <p className="text-sm font-semibold">علاقه‌مندی‌ها</p>
                <p className="text-xs text-[var(--text-muted)]">
                  {toPersianDigits(wishlist.length)} محصول ذخیره‌شده
                </p>
              </div>
            </div>
            <ChevronLeft size={18} />
          </Link>

          <Link
            href="/my/notifications/"
            className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-4 transition hover:bg-[var(--bg-secondary)]"
          >
            <div className="flex items-center gap-3">
              <Bell size={20} />
              <div>
                <p className="text-sm font-semibold">اعلان‌ها</p>
                <p className="text-xs text-[var(--text-muted)]">
                  {unreadNotifs > 0
                    ? `${toPersianDigits(unreadNotifs)} اعلان خوانده‌نشده`
                    : 'پیام‌ها و اطلاعیه‌های موجودی'}
                </p>
              </div>
            </div>
            <ChevronLeft size={18} />
          </Link>

          <Link
            href="/game/"
            className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-sand)] p-4 text-[#111] transition hover:opacity-95"
          >
            <div className="flex items-center gap-3">
              <Sparkles size={20} />
              <div>
                <p className="text-sm font-semibold">گردونه شانس و جعبه هدیه</p>
                <p className="text-xs opacity-80">شانس خود را برای دریافت کد تخفیف امتحان کنید</p>
              </div>
            </div>
            <ChevronLeft size={18} />
          </Link>

          <Link
            href="/contactus/"
            className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-4 transition hover:bg-[var(--bg-secondary)]"
          >
            <div className="flex items-center gap-3">
              <MapPin size={20} />
              <div>
                <p className="text-sm font-semibold">پشتیبانی و راهنما</p>
                <p className="text-xs text-[var(--text-muted)]">پرسش‌های متداول و واتس‌اپ</p>
              </div>
            </div>
            <ChevronLeft size={18} />
          </Link>
        </section>
      </div>
    </main>
  );
}
