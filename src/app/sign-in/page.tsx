'use client';

import React, { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Lock, ShieldCheck, Smartphone } from 'lucide-react';
import { ShikshoLogo } from '@/components/Icons';
import { useStore } from '@/context/StoreContext';
import { toPersianDigits } from '@/lib/format';

function SignInContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect_to') || '/my/';
  const { loginUser, showToast } = useStore();

  const [tab, setTab] = useState<'otp' | 'password'>('otp');
  const [mobile, setMobile] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [error, setError] = useState('');

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!/^09\d{9}$/.test(mobile.trim())) {
      setError('شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.');
      return;
    }
    if (!otpSent) {
      setOtpSent(true);
      showToast('کد تایید ۵ رقمی به شماره شما ارسال شد (کد آزمایشی: ۱۲۳۴۵)');
      return;
    }
    if (otpCode.trim().length < 4) {
      setError('لطفاً کد تایید پیامکی را وارد کنید.');
      return;
    }
    loginUser({
      mobile: mobile.trim(),
      firstName: firstName.trim() || 'کاربر شیک‌شو',
    });
    showToast('خوش آمدید!');
    router.push(redirectTo);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!/^09\d{9}$/.test(mobile.trim())) {
      setError('شماره موبایل نامعتبر است.');
      return;
    }
    if (password.length < 4) {
      setError('رمز عبور باید حداقل ۴ کاراکتر باشد.');
      return;
    }
    loginUser({
      mobile: mobile.trim(),
      firstName: firstName.trim() || 'کاربر شیک‌شو',
    });
    showToast('ورود با موفقیت انجام شد.');
    router.push(redirectTo);
  };

  return (
    <main className="page-shell page-shell-signin page-shell-nav-clear items-center justify-center">
      <div className="signin-split">
        {/* Decorative Brand Panel (Desktop) */}
        <div className="hidden flex-col justify-between bg-[var(--bg-sand)] p-10 text-[#111] lg:flex">
          <div>
            <ShikshoLogo className="h-7 w-auto text-[#111]" />
            <h2 className="mt-6 text-2xl font-medium">عضویت در باشگاه مشتریان شیک‌شو</h2>
            <p className="mt-2 text-sm leading-7 text-[#444]">
              از سال ۱۳۹۲ همراه استایل روزمره شما. با ورود به حساب کاربری می‌توانید
              سفارش‌ها را پیگیری کنید و در گردونه شانس جایزه بگیرید.
            </p>
          </div>
          <ul className="space-y-3 text-sm font-medium">
            <li className="flex items-center gap-2">
              <ShieldCheck size={18} />
              <span>پیگیری لحظه‌ای وضعیت ارسال و کد رهگیری پست</span>
            </li>
            <li className="flex items-center gap-2">
              <Smartphone size={18} />
              <span>ذخیره آدرس‌ها و سبد خرید روی همه دستگاه‌ها</span>
            </li>
            <li className="flex items-center gap-2">
              <Lock size={18} />
              <span>دریافت هدیه تولد و کدهای تخفیف اختصاصی</span>
            </li>
          </ul>
        </div>

        {/* Auth Card */}
        <div className="sign-in-card mx-auto w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--bg-primary)] p-6 sm:p-8">
          <div className="sign-in-head mb-6 text-center lg:text-right">
            <div className="mb-3 flex justify-center lg:hidden">
              <ShikshoLogo className="site-logo h-6 w-auto" />
            </div>
            <h1 className="sign-in-title text-xl font-semibold">ورود یا ثبت‌نام</h1>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              برای ورود سریع شماره موبایل خود را وارد کنید.
            </p>
          </div>

          <div className="mb-5 grid grid-cols-2 gap-1 rounded-xl bg-[var(--bg-secondary)] p-1 text-xs font-medium">
            <button
              type="button"
              className={`rounded-lg py-2 transition ${
                tab === 'otp'
                  ? 'bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-secondary)]'
              }`}
              onClick={() => {
                setTab('otp');
                setError('');
              }}
            >
              کد یک‌بارمصرف
            </button>
            <button
              type="button"
              className={`rounded-lg py-2 transition ${
                tab === 'password'
                  ? 'bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-secondary)]'
              }`}
              onClick={() => {
                setTab('password');
                setError('');
              }}
            >
              رمز عبور
            </button>
          </div>

          {tab === 'otp' ? (
            <form onSubmit={handleOtpSubmit} className="flex flex-col gap-3.5">
              <label className="float-field">
                <input
                  type="tel"
                  dir="ltr"
                  placeholder=" "
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="float-input text-left"
                />
                <span className="float-label">شماره موبایل ({toPersianDigits('09123456789')})</span>
              </label>

              {otpSent && (
                <>
                  <label className="float-field">
                    <input
                      type="text"
                      dir="ltr"
                      placeholder=" "
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="float-input text-left font-mono tracking-widest"
                    />
                    <span className="float-label">کد تایید پیامکی</span>
                  </label>
                  <label className="float-field">
                    <input
                      type="text"
                      placeholder=" "
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="float-input"
                    />
                    <span className="float-label">نام شما (اختیاری)</span>
                  </label>
                </>
              )}

              {error && <p className="field-error text-xs">{error}</p>}

              <button
                type="submit"
                className="btn-cta mt-2 h-12 rounded-2xl bg-[var(--cta-bg)] text-sm font-semibold text-[var(--cta-fg)]"
              >
                {otpSent ? 'ورود به حساب' : 'ارسال کد تایید'}
              </button>
            </form>
          ) : (
            <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-3.5">
              <label className="float-field">
                <input
                  type="tel"
                  dir="ltr"
                  placeholder=" "
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="float-input text-left"
                />
                <span className="float-label">شماره موبایل</span>
              </label>

              <label className="float-field">
                <input
                  type="password"
                  dir="ltr"
                  placeholder=" "
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="float-input text-left"
                />
                <span className="float-label">رمز عبور</span>
              </label>

              {error && <p className="field-error text-xs">{error}</p>}

              <button
                type="submit"
                className="btn-cta mt-2 h-12 rounded-2xl bg-[var(--cta-bg)] text-sm font-semibold text-[var(--cta-fg)]"
              >
                ورود با رمز عبور
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={<main className="page-shell page-shell-narrow" />}>
      <SignInContent />
    </Suspense>
  );
}
