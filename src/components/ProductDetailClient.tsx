'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Share2,
  Star,
  X,
  ZoomIn,
} from 'lucide-react';
import { Product, ProductReview } from '@/types/store';
import { useStore } from '@/context/StoreContext';
import { formatNumberFa, formatToman, toPersianDigits } from '@/lib/format';
import { ProductStrip } from '@/components/ProductStrip';

export function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const {
    addToCart,
    isWishlisted,
    toggleWishlist,
    recordRecentView,
    showToast,
    mounted,
  } = useStore();

  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.swatches.find((s) => s.available)?.name || product.swatches[0]?.name || ''
  );
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [zoomed, setZoomed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [openAcc, setOpenAcc] = useState<string>('desc');
  const [reviewsList, setReviewsList] = useState<ProductReview[]>(
    product.reviews.length > 0
      ? product.reviews
      : [
          {
            author: 'نگار م.',
            date: '۱۴۰۵/۰۸/۱۲',
            text: 'کیفیت دوخت و جنس پارچه فوق‌العاده بود و دقیقاً مطابق عکس‌هاست.',
            verified: true,
            rating: 5,
          },
          {
            author: 'سارا کریمی',
            date: '۱۴۰۵/۰۷/۲۸',
            text: 'رنگش روی تن خیلی شیک می‌ایسته و بسته‌بندی تمیزی داشت.',
            verified: true,
            rating: 5,
          },
        ]
  );
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [bisMobile, setBisMobile] = useState('');
  const [bisSubmitted, setBisSubmitted] = useState(false);

  useEffect(() => {
    recordRecentView(product.slug);
  }, [product.slug, recordRecentView]);

  const images = product.images.length > 0 ? product.images : [product.image];
  const currentImg = images[activePhotoIdx] || images[0];
  const wish = mounted && isWishlisted(product.slug);

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    try {
      if (navigator.share) {
        await navigator.share({ title: product.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        showToast('لینک محصول کپی شد');
      }
    } catch {
      // ignore cancelled share
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewText.trim()) return;
    setReviewsList((prev) => [
      {
        author: 'شما',
        date: 'امروز',
        text: newReviewText.trim(),
        verified: false,
        rating: newReviewRating,
      },
      ...prev,
    ]);
    setNewReviewText('');
    showToast('دیدگاه شما ثبت شد');
  };

  const defaultSizeTableHtml = `
    <p>اندازه‌های استاندارد محصول بر اساس سانتی‌متر:</p>
    <table>
      <thead><tr><th>سایز</th><th>مناسب استایل</th><th>عرض سینه</th><th>قد لباس</th></tr></thead>
      <tbody>
        <tr><td>سایز ۱</td><td>S تا L (۳۶ تا ۴۲)</td><td>۴۲ تا ۴۸ سانتی‌متر</td><td>۵۸ تا ۶۲ سانتی‌متر</td></tr>
        <tr><td>سایز ۲</td><td>XL تا XXXL (۴۴ تا ۴۸)</td><td>۴۹ تا ۵۶ سانتی‌متر</td><td>۶۳ تا ۶۶ سانتی‌متر</td></tr>
      </tbody>
    </table>
  `;

  const sizeAccordion = product.accordions.find((a) => a.title.includes('سایز'));

  return (
    <main className="page-shell-pdp">
      <div className="pdp-split">
        {/* LEFT/START: GALLERY */}
        <div className="relative">
          {/* Desktop Split Gallery */}
          <div className="pdp-gallery-desktop">
            <div className="pdp-thumbs">
              <div className="scrollbar-hide flex h-full flex-col gap-1.5 overflow-y-auto">
                {images.map((src, idx) => (
                  <button
                    key={src + idx}
                    type="button"
                    data-thumb={idx}
                    aria-label={`تصویر ${toPersianDigits(idx + 1)} از ${toPersianDigits(images.length)}`}
                    aria-current={activePhotoIdx === idx ? 'true' : undefined}
                    className={`pressable aspect-[3/4] w-full shrink-0 cursor-pointer overflow-hidden rounded-[9px] border transition-[border-color] duration-150 ${
                      activePhotoIdx === idx
                        ? 'border-[var(--text-primary)]'
                        : 'border-transparent hover:border-[var(--text-primary)]/35'
                    }`}
                    onClick={() => setActivePhotoIdx(idx)}
                  >
                    <img
                      src={src}
                      alt=""
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="pdp-stage">
              <div className="pdp-stage-frame">
                <div
                  className={`pdp-inline-zoom ${zoomed ? 'is-zoomed' : ''}`}
                  tabIndex={0}
                  role="group"
                  aria-label="تصویر محصول"
                  onMouseMove={(e) => {
                    if (!zoomed) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width) * 100;
                    const y = ((e.clientY - rect.top) / rect.height) * 100;
                    setZoomPos({ x, y });
                  }}
                  onClick={() => setZoomed((z) => !z)}
                >
                  <div className="pdp-zoom-layer">
                    <img
                      src={currentImg}
                      alt={product.title}
                      className="h-full w-full object-cover transition-transform duration-200"
                      style={
                        zoomed
                          ? {
                              transform: 'scale(1.85)',
                              transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                            }
                          : undefined
                      }
                    />
                  </div>
                  <button
                    type="button"
                    className="pdp-zoom-toggle"
                    aria-label="بزرگ‌نمایی تصویر"
                    aria-pressed={zoomed}
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxOpen(true);
                    }}
                  >
                    <ZoomIn size={16} />
                  </button>
                  <span className="pdp-zoom-hint">برای بزرگ‌نمایی کلیک کنید</span>
                </div>

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="pdp-stage-nav is-prev"
                      aria-label="عکس قبلی"
                      onClick={() =>
                        setActivePhotoIdx((i) => (i - 1 + images.length) % images.length)
                      }
                    >
                      <ChevronRight size={18} />
                    </button>
                    <button
                      type="button"
                      className="pdp-stage-nav is-next"
                      aria-label="عکس بعدی"
                      onClick={() => setActivePhotoIdx((i) => (i + 1) % images.length)}
                    >
                      <ChevronLeft size={18} />
                    </button>
                  </>
                )}

                <span className="pdp-album-count">
                  {toPersianDigits(activePhotoIdx + 1)} / {toPersianDigits(images.length)}
                </span>
              </div>
            </div>
          </div>

          {/* Mobile Gallery */}
          <div className="product-gallery-mobile relative overflow-hidden md:hidden">
            <div className="aspect-[3/4] w-full overflow-hidden bg-[var(--bg-secondary)]">
              <img
                src={currentImg}
                alt={product.title}
                className="h-full w-full object-cover"
                onClick={() => setLightboxOpen(true)}
              />
            </div>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="pdp-stage-nav is-prev"
                  aria-label="عکس قبلی"
                  onClick={() =>
                    setActivePhotoIdx((i) => (i - 1 + images.length) % images.length)
                  }
                >
                  <ChevronRight size={18} />
                </button>
                <button
                  type="button"
                  className="pdp-stage-nav is-next"
                  aria-label="عکس بعدی"
                  onClick={() => setActivePhotoIdx((i) => (i + 1) % images.length)}
                >
                  <ChevronLeft size={18} />
                </button>
              </>
            )}

            <span className="pdp-album-count">
              {toPersianDigits(activePhotoIdx + 1)} / {toPersianDigits(images.length)}
            </span>
          </div>
        </div>

        {/* RIGHT/END: BUY PANEL */}
        <div className="pdp-buy">
          <div className="pdp-crumb-wrap">
            <nav className="pdp-crumb" aria-label="مسیر صفحه">
              <Link href="/shop/">فروشگاه</Link>
              {product.breadcrumbs
                .filter((b) => b.url && b.url !== '/' && b.url !== '/shop/' && !b.url.includes('/product/'))
                .slice(-2)
                .map((b) => (
                  <React.Fragment key={b.url}>
                    <ChevronLeft size={12} />
                    <Link href={b.url}>{b.name}</Link>
                  </React.Fragment>
                ))}
            </nav>
          </div>

          <div className="flex items-start justify-between gap-3">
            <h1 className="text-pretty text-xl font-medium leading-snug md:text-[1.75rem] md:leading-tight">
              {product.title}
            </h1>
            <button
              type="button"
              aria-label="اشتراک‌گذاری"
              onClick={handleShare}
              className="pressable-icon flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
            >
              <Share2 size={16} />
            </button>
          </div>

          <div className="pdp-price-row">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="text-xl font-semibold">{formatToman(product.price)}</p>
              {product.originalPrice && product.originalPrice > product.price && (
                <p className="text-sm text-[var(--text-muted)] line-through">
                  {formatToman(product.originalPrice)}
                </p>
              )}
            </div>

            <button
              type="button"
              className="pdp-rating pressable"
              aria-label={`امتیاز ${toPersianDigits(product.ratingValue)} از ۵`}
              onClick={() => {
                setOpenAcc('reviews');
                document.getElementById('pdp-reviews-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <span className="font-semibold text-[var(--text-primary)]">
                {toPersianDigits(product.ratingValue)}
              </span>
              <span>({formatNumberFa(product.reviewCount)})</span>
            </button>
          </div>

          {product.swatches.length > 0 && (
            <div data-option-group="رنگ">
              <div className="pdp-opt-head">
                <span className="text-[var(--text-secondary)]">رنگ</span>
                <span className="text-xs font-medium text-[var(--text-primary)]">
                  {selectedColor}
                </span>
              </div>
              <div className="swatch-row swatch-row--pdp">
                {product.swatches.map((sw, idx) => (
                  <button
                    key={sw.name + idx}
                    type="button"
                    aria-pressed={selectedColor === sw.name}
                    aria-label={`${sw.name}${sw.available ? '' : ' ناموجود'}`}
                    title={sw.name}
                    className={`swatch-hit ${selectedColor === sw.name ? 'swatch-hit--on' : ''} ${
                      !sw.available ? 'opacity-50' : ''
                    }`}
                    onClick={() => {
                      setSelectedColor(sw.name);
                      if (images[idx % images.length]) {
                        setActivePhotoIdx(idx % images.length);
                      }
                    }}
                  >
                    <span
                      className={`swatch-dot pointer-events-none ${sw.isLight ? 'swatch-dot--light' : ''} ${
                        selectedColor === sw.name ? 'swatch-dot--selected' : ''
                      }`}
                      style={
                        {
                          background: sw.hex,
                          color: sw.isLight ? '#c8c8c8' : sw.hex,
                          '--swatch-c': sw.isLight ? '#c8c8c8' : sw.hex,
                        } as React.CSSProperties
                      }
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.sizes.length > 0 && (
            <div data-option-group="سایز" className="mt-2">
              <div className="pdp-opt-head">
                <span className="text-[var(--text-secondary)]">سایز</span>
                <button
                  type="button"
                  onClick={() => setOpenAcc('size')}
                  className="text-xs text-[var(--text-secondary)] underline underline-offset-4"
                >
                  راهنمای سایز
                </button>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    aria-pressed={selectedSize === sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium transition ${
                      selectedSize === sz
                        ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--bg-primary)]'
                        : 'border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:border-[var(--brand)]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ACTION BAR (BUY / WISHLIST / BACK IN STOCK) */}
          <div className="action-bar-inline mt-5">
            {product.inStock ? (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  className="btn-cta flex h-13 flex-1 items-center justify-center rounded-2xl bg-[var(--cta-bg)] text-sm font-semibold text-[var(--cta-fg)] shadow-sm transition active:scale-[0.98]"
                  onClick={() =>
                    addToCart(product, {
                      color: selectedColor,
                      size: selectedSize,
                      quantity: 1,
                    })
                  }
                >
                  افزودن به سبد خرید — {formatToman(product.price)}
                </button>

                <button
                  type="button"
                  aria-label="افزودن به علاقه‌مندی"
                  aria-pressed={wish}
                  onClick={() => toggleWishlist(product.slug, product.title)}
                  className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] transition ${
                    wish ? 'border-[var(--sale-color)] text-[var(--sale-color)]' : ''
                  }`}
                >
                  <Heart size={20} fill={wish ? 'currentColor' : 'none'} />
                </button>
              </div>
            ) : (
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-4">
                <p className="mb-2 text-xs font-semibold text-[var(--text-primary)]">
                  این محصول فعلاً ناموجود است
                </p>
                {bisSubmitted ? (
                  <p className="text-xs text-[var(--success)]">
                    شماره شما ثبت شد. به محض موجود شدن به شما پیامک می‌دهیم.
                  </p>
                ) : (
                  <form
                    className="flex gap-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!bisMobile.trim()) return;
                      setBisSubmitted(true);
                      showToast('اطلاع‌رسانی موجودی برای شما ثبت شد');
                    }}
                  >
                    <input
                      type="tel"
                      dir="ltr"
                      placeholder="09xxxxxxxxx"
                      value={bisMobile}
                      onChange={(e) => setBisMobile(e.target.value)}
                      className="shiksho-input h-10 flex-1 text-left text-xs"
                    />
                    <button
                      type="submit"
                      className="btn-bis rounded-xl bg-[var(--brand)] px-4 text-xs font-medium text-[var(--bg-primary)]"
                    >
                      به من خبر بده
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* ACCORDIONS: DESCRIPTION / SIZE GUIDE / REVIEWS */}
          <div className="mt-6 divide-y divide-[var(--border)] border-t border-[var(--border)]">
            {/* Description */}
            <div className="product-acc">
              <button
                type="button"
                className="product-acc-trigger flex w-full items-center justify-between py-4 text-sm font-medium"
                aria-expanded={openAcc === 'desc'}
                onClick={() => setOpenAcc(openAcc === 'desc' ? '' : 'desc')}
              >
                <span>توضیحات محصول</span>
                <ChevronDown
                  size={16}
                  className={`product-acc-chevron ${openAcc === 'desc' ? 'is-open' : ''}`}
                />
              </button>
              <div className={`product-acc-body ${openAcc === 'desc' ? 'is-open' : ''}`}>
                <div className="product-acc-inner">
                  <div className="pb-4 text-sm leading-7 text-[var(--text-secondary)]">
                    <p>{product.description}</p>
                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-[var(--text-muted)]">
                      <span>کد کالا: {product.sku}</span>
                      <span>برند: {product.brand.name}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Size Guide */}
            <div className="product-acc">
              <button
                type="button"
                className="product-acc-trigger flex w-full items-center justify-between py-4 text-sm font-medium"
                aria-expanded={openAcc === 'size'}
                onClick={() => setOpenAcc(openAcc === 'size' ? '' : 'size')}
              >
                <span>راهنمای سایز و نگهداری</span>
                <ChevronDown
                  size={16}
                  className={`product-acc-chevron ${openAcc === 'size' ? 'is-open' : ''}`}
                />
              </button>
              <div className={`product-acc-body ${openAcc === 'size' ? 'is-open' : ''}`}>
                <div className="product-acc-inner">
                  <div className="pb-4 text-sm text-[var(--text-secondary)]">
                    <div
                      className="cms-body overflow-x-auto [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-[var(--border)] [&_td]:px-3 [&_td]:py-2 [&_td]:text-xs [&_th]:border [&_th]:border-[var(--border)] [&_th]:bg-[var(--bg-secondary)] [&_th]:px-3 [&_th]:py-2 [&_th]:text-xs"
                      dangerouslySetInnerHTML={{
                        __html: sizeAccordion?.html || defaultSizeTableHtml,
                      }}
                    />
                    <Link
                      href="/care-guide/"
                      className="mt-3 inline-block text-xs underline underline-offset-4"
                    >
                      مطالعه راهنمای کامل شستشو و نگهداری ←
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div id="pdp-reviews-section" className="product-acc">
              <button
                type="button"
                className="product-acc-trigger flex w-full items-center justify-between py-4 text-sm font-medium"
                aria-expanded={openAcc === 'reviews'}
                onClick={() => setOpenAcc(openAcc === 'reviews' ? '' : 'reviews')}
              >
                <span>نظرات کاربران ({formatNumberFa(reviewsList.length)})</span>
                <ChevronDown
                  size={16}
                  className={`product-acc-chevron ${openAcc === 'reviews' ? 'is-open' : ''}`}
                />
              </button>
              <div className={`product-acc-body ${openAcc === 'reviews' ? 'is-open' : ''}`}>
                <div className="product-acc-inner">
                  <div className="flex flex-col gap-3 pb-4">
                    <form
                      onSubmit={handleSubmitReview}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]/50 p-3.5"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-xs font-medium">ثبت دیدگاه شما</span>
                        <div className="star-picker flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => setNewReviewRating(st)}
                              className="p-0.5"
                            >
                              <Star
                                size={15}
                                className={
                                  st <= newReviewRating
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-[var(--text-muted)]'
                                }
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="تجربه خود از این محصول را بنویسید..."
                          value={newReviewText}
                          onChange={(e) => setNewReviewText(e.target.value)}
                          className="shiksho-input h-10 flex-1 text-xs"
                        />
                        <button
                          type="submit"
                          className="rounded-xl bg-[var(--brand)] px-4 text-xs font-medium text-[var(--bg-primary)]"
                        >
                          ثبت
                        </button>
                      </div>
                    </form>

                    {reviewsList.map((rev, i) => (
                      <article
                        key={i}
                        className="rounded-2xl border border-[var(--border)] p-4"
                      >
                        <header className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <span className="truncate text-sm font-semibold">
                              {rev.author}
                            </span>
                            <span className="inline-flex items-center gap-px" dir="ltr">
                              {Array.from({ length: rev.rating }).map((_, s) => (
                                <Star
                                  key={s}
                                  size={11}
                                  className="fill-amber-400 text-amber-400"
                                />
                              ))}
                            </span>
                            {rev.verified && (
                              <span className="shrink-0 rounded-full bg-[var(--success-bg)] px-2 py-0.5 text-[10px] text-[var(--success)]">
                                خرید تأیید شده
                              </span>
                            )}
                          </div>
                          <span className="shrink-0 text-[11px] text-[var(--text-muted)]">
                            {rev.date}
                          </span>
                        </header>
                        <p className="mt-2 whitespace-pre-line text-sm leading-7 text-[var(--text-secondary)]">
                          {rev.text}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <div className="mt-12 pb-10">
        <ProductStrip
          title="محصولات مشابه"
          href="/shop/"
          products={relatedProducts}
          colsDesktop={4}
          colsMobile={2}
        />
      </div>

      {/* FULLSCREEN LIGHTBOX */}
      {lightboxOpen && (
        <div
          className="product-lightbox fixed inset-0 z-[140] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white"
            aria-label="بستن"
            onClick={() => setLightboxOpen(false)}
          >
            <X size={20} />
          </button>
          <img
            src={currentImg}
            alt={product.title}
            className="max-h-[90vh] max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}
