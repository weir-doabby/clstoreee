import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MAG_ARTICLES } from '@/data/storefront';

export function generateStaticParams() {
  return MAG_ARTICLES.filter((a) => a.href.startsWith('/mag/')).map((a) => ({
    slug: a.slug,
  }));
}

export default async function MagArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = MAG_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <main className="page-shell page-shell-narrow page-shell-nav-clear">
      <p className="cms-mag-kicker">
        <Link href="/mag/">مجله شیک شو</Link>
      </p>
      <h1 className="text-2xl font-medium leading-tight text-[var(--text-primary)]">
        {article.title}
      </h1>
      <time className="cms-mag-date">
        {article.dateFa} — بروزرسانی {article.updatedFa}
      </time>

      <img
        src={article.image}
        alt={article.title}
        className="cms-mag-hero rounded-2xl object-cover"
      />

      <article dir="rtl" lang="fa" className="cms-body">
        <div className="wp-page">
          <p>{article.excerpt}</p>
          <p>
            انتخاب درست پارچه و توجه به هم‌نشینی رنگ‌ها نه تنها استایل روزمره شما را شیک‌تر و
            متمایزتر می‌کند، بلکه باعث راحتی پوست و دوام طولانی‌تر لباس‌ها در فصل‌های مختلف
            سال می‌شود.
          </p>
          <p>
            برای مشاهده مدل‌های جدید فصل می‌توانید به صفحه{' '}
            <Link href="/shop/">فروشگاه شیک‌شو</Link> سر بزنید یا{' '}
            <Link href="/care-guide/">راهنمای شستشو و نگهداری</Link> را مطالعه کنید.
          </p>
        </div>
      </article>
    </main>
  );
}
