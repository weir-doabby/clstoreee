'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageSquareWarning, X } from 'lucide-react';
import { ShikshoLogo } from '@/components/Icons';
import { useStore } from '@/context/StoreContext';
import { withBase } from '@/lib/paths';

export function Footer() {
  const pathname = usePathname();
  const { showToast } = useStore();
  const feedbackRef = useRef<HTMLDialogElement>(null);
  const [kind, setKind] = useState('bug');
  const [message, setMessage] = useState('');
  const [contact, setContact] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const openFeedback = () => {
    feedbackRef.current?.showModal();
  };

  const closeFeedback = () => {
    feedbackRef.current?.close();
  };

  const submitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitting(true);
    try {
      const existing = JSON.parse(localStorage.getItem('shiksho_feedback') || '[]');
      existing.push({ kind, message, contact, path: pathname, at: new Date().toISOString() });
      localStorage.setItem('shiksho_feedback', JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }
    setSubmitting(false);
    setMessage('');
    setContact('');
    closeFeedback();
    showToast('پیام شما با موفقیت ثبت شد. ممنون از همراهی‌تان.');
  };

  const navLinks = [
    { label: 'خانه', href: '/' },
    { label: 'فروشگاه', href: '/shop/' },
    { label: 'پشتیبانی', href: '/contactus/' },
    { label: 'قوانین و مقررات', href: '/terms/' },
  ];

  return (
    <div className="site-footer-slot mt-auto w-full">
      <div className="site-footer-clip">
        <footer className="site-footer w-full">
          <div className="footer-editorial">
            <div className="footer-aurora" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className="footer-watermark" aria-hidden="true">
              <ShikshoLogo className="w-full h-auto" width={970} height={170} />
            </div>

            <div className="footer-editorial-content">
              <div className="footer-columns">
                <section>
                  <h2>در شیک‌شو</h2>
                  <nav aria-label="منوی پاورقی">
                    <ul className="site-footer-nav">
                      {navLinks.map((lnk) => (
                        <li key={lnk.href} className="site-footer-nav-item">
                          <Link
                            className={`site-footer-nav-link ${
                              pathname === lnk.href ? 'is-active' : ''
                            }`}
                            href={lnk.href}
                          >
                            {lnk.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </section>

                <section>
                  <h2>همراه ما باشید</h2>
                  <div className="footer-social-list">
                    <a
                      href="https://www.instagram.com/__shiksho__"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="اینستاگرام"
                      className="site-footer-social-link"
                    >
                      <i className="fa-instagram" aria-hidden="true" />
                      <span>اینستاگرام</span>
                    </a>
                    <a
                      href="https://wa.me/989001798887"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="واتساپ"
                      className="site-footer-social-link"
                    >
                      <i className="fa-whatsapp" aria-hidden="true" />
                      <span>واتساپ</span>
                    </a>
                    <a
                      href="https://play.google.com/store/apps/details?id=com.shiksho.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="اپلیکیشن شیک‌شو"
                      className="site-footer-social-link"
                    >
                      <i className="fa-google-play" aria-hidden="true" />
                      <span>اپلیکیشن شیک‌شو</span>
                    </a>
                  </div>
                </section>

                <section className="footer-story">
                  <h2>از سال ۱۳۹۲، برای شما</h2>
                  <div className="footer-story-text">
                    <p>
                      شیک شو از سال ۱۳۹۲ لباس زنانه تولید می‌کند. هر فصل ترندهای رنگی و
                      مدل‌های دنیا را رصد می‌کنیم، انتخاب می‌کنیم و آنچه با سلیقه و فرهنگ
                      ایرانی جور درمی‌آید را می‌دوزیم.{' '}
                      <Link href="/our-story/">داستان ما ←</Link>
                    </p>
                  </div>

                  <div className="site-footer-certs">
                    <div
                      className="site-footer-cert overflow-hidden"
                      style={{ background: '#ffffff00' }}
                    >
                      <a
                        target="_blank"
                        href="https://trustseal.enamad.ir/?id=659017&Code=T2Trjqvg20JXMPeNGmiwFloSWDGJohvq"
                        rel="noopener noreferrer"
                      >
                        <img
                          width={55}
                          height={71}
                          src={withBase('/badges/enamad-v1.svg')}
                          alt="نماد اعتماد"
                          style={{ cursor: 'pointer' }}
                        />
                      </a>
                    </div>
                    <div
                      className="site-footer-cert overflow-hidden"
                      style={{ background: '#ffffff00' }}
                    >
                      <Link
                        className="ux-logo-link block"
                        title="ISO 10668:2010 certified"
                        href="/our-story/iso106682010/"
                      >
                        <img
                          src={withBase('/badges/iso-10668-v1.svg')}
                          title="ISO 10668:2010 certified"
                          alt="ISO 10668:2010 certified"
                          style={{ height: '55px', width: 'auto' }}
                        />
                      </Link>
                    </div>
                  </div>
                </section>
              </div>

              <Link className="footer-grand-logo" aria-label="شیک‌شو" href="/">
                <ShikshoLogo className="site-logo" />
              </Link>

              <div className="footer-bottom-line">
                <div>
                  <Link href="/terms/">قوانین و مقررات</Link>
                  <Link href="/contactus/">ارتباط با ما</Link>
                  <button
                    type="button"
                    className="feedback-trigger"
                    onClick={openFeedback}
                  >
                    <MessageSquareWarning size={14} strokeWidth={1.75} />
                    <span>گزارش مشکل</span>
                  </button>
                </div>
                <p dir="ltr">
                  © 2026 Shiksho.co{' '}
                  <span className="footer-build-version">v3.0.0</span>
                </p>
              </div>
            </div>
          </div>

          <div className="site-footer-nav-clear" aria-hidden="true" />
        </footer>
      </div>

      {/* FEEDBACK DIALOG */}
      <dialog
        ref={feedbackRef}
        className="feedback-dialog"
        aria-label="گزارش مشکل یا بازخورد"
        onClick={(e) => {
          if (e.target === feedbackRef.current) closeFeedback();
        }}
      >
        <form className="feedback-form" onSubmit={submitFeedback}>
          <div className="flex items-center justify-between gap-2">
            <h2 className="feedback-title">گزارش مشکل یا بازخورد</h2>
            <button
              type="button"
              className="floating-icon"
              aria-label="بستن"
              onClick={closeFeedback}
            >
              <X size={18} />
            </button>
          </div>
          <p className="feedback-note">
            اگر بخشی از سایت درست کار نمی‌کند یا پیشنهادی دارید، همین‌جا بنویسید.
          </p>

          <div className="feedback-kinds flex flex-wrap gap-2 py-1">
            {[
              { id: 'bug', label: 'گزارش خطا' },
              { id: 'suggestion', label: 'پیشنهاد' },
              { id: 'other', label: 'سایر موارد' },
            ].map((k) => (
              <button
                key={k.id}
                type="button"
                className={`feedback-kind rounded-full border px-3 py-1 text-xs font-medium ${
                  kind === k.id
                    ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--bg-primary)]'
                    : 'border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)]'
                }`}
                onClick={() => setKind(k.id)}
              >
                {k.label}
              </button>
            ))}
          </div>

          <label className="feedback-label text-xs font-medium">
            توضیحات *
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="موضوع یا خطایی که دیدید را بنویسید..."
              className="feedback-textarea mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-3 text-sm outline-none focus:border-[var(--brand)]"
            />
          </label>

          <label className="feedback-label text-xs font-medium">
            شماره تماس یا ایمیل (اختیاری)
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="برای پیگیری پاسخ..."
              className="feedback-input mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-2 text-sm outline-none focus:border-[var(--brand)]"
            />
          </label>

          <div className="feedback-actions mt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              className="feedback-cancel rounded-xl border border-[var(--border)] px-4 py-2 text-xs font-medium"
              onClick={closeFeedback}
            >
              انصراف
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="feedback-submit rounded-xl bg-[var(--brand)] px-5 py-2 text-xs font-semibold text-[var(--bg-primary)]"
            >
              {submitting ? 'در حال ارسال...' : 'ارسال بازخورد'}
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
