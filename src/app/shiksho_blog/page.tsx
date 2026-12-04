import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'رابطه ی سلامت و پوشاک | مجله شیک شو',
};

export default function ShikshoBlogArticlePage() {
  return (
    <main className="page-shell page-shell-narrow page-shell-nav-clear">
      <p className="cms-mag-kicker">
        <Link href="/mag/">مجله شیک شو</Link>
      </p>
      <h1 className="text-2xl font-medium leading-tight text-[var(--text-primary)]">
        رابطه ی سلامت و پوشاک
      </h1>
      <time className="cms-mag-date" dateTime="2023-05-24T12:02:16+00:00">
        ۱۴۰۲/۰۳/۰۳ — بروزرسانی ۱۴۰۵/۰۶/۱۰
      </time>

      <img
        src="https://api.shiksho.co/media/file_upload/post01_2fe205ed.png"
        alt="رابطه ی سلامت و پوشاک"
        className="cms-mag-hero rounded-2xl"
        decoding="async"
      />

      <article dir="rtl" lang="fa" className="cms-body">
        <div className="wp-page">
          <p>در این مقاله می خواهیم تاثیرات مستقیم کیفیت پوشاک بر سلامت انسان را بررسی کنیم.</p>
          <h2>عوارض پوشیدن لباس پلاستیکی</h2>
          <p>
            اگر عادت به پوشیدن لباس هایی با الیاف مصنوعی دارید شاید نمی دانید که استفاده طولانی
            مدت از لباس های پلاستیکی چه عوارضی دارد و چگونه می تواند به سلامتی شما آسیب بزند.
          </p>
          <p>
            همواره لباس های نخی و الیاف طبیعی به عنوان بهترین جنس برای لباس های روزمره معرفی شده
            اند که علاوه بر راحتی و احساس آرامش، با انواع پوست سازگاری دارند. در مقابل لباس های
            پلاستیکی مانند جنس نایلونی، پلی استر و اکریلیک علاوه بر تاثیری که در افزایش تعریق
            بدن دارند و راحت نیستند، می تواند مشکلات زیادی را برای سلامتی شما به همراه داشته
            باشند.
          </p>
          <h2>
            ۱. <strong>گرمازدگی و آسیب کبد و کلیه</strong>
          </h2>
          <p>
            برخی پوشیدن لباس های پلاستیکی را راه حل مناسبی برای کاهش سریعتر وزن می دانند، در
            صورتی که تنها موجب تعریق بیشتر بدن شده و با کاهش آب بدن و بروز گرمازدگی می تواند
            باعث آسیب به غده هیپوتالاموس یا آسیب کبدی و کلیوی شود.
          </p>
          <h2>۲. ضایعات پوستی</h2>
          <p>
            از جمله عوارض پوشیدن لباس پلاستیکی در طولانی مدت باعث ایجاد خارش، سوزش، کهیر و یا
            آکنه در پوست افراد شود.
          </p>
          <figure>
            <img
              src="https://api.shiksho.co/media/content/2023/05/01@2x-large.png"
              alt="ضایعات پوستی"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <h2>۳. آسیب به قلب و ریه ها</h2>
          <p>
            بسیاری از لباس های پلاستیکی حاوی مواد مضر شیمیایی هستند که می تواند از طریق جذب
            پوستی فرآیند قلب و ریه ها را مختل کند.
          </p>
          <h2>۴. سر درد</h2>
          <p>
            این لباس ها به دلیل جنس نایلونی که دارند، باعث افزایش تعریق و ایجاد گرما در بدن فرد
            می شوند و آب بدن به سرعت تبخیر می شود که با سردرد همراه است.
          </p>
          <figure>
            <img
              src="https://api.shiksho.co/media/content/2023/05/02@2x-large.png"
              alt="سردرد ناشی از الیاف نامناسب"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <h2>۵. تهوع</h2>
          <p>
            وجود ماده مضر تفلون در لباس های نایلونی که خاصیت ضد چروک و مقاوم بودن لباس های
            پلاستیکی نیز ناشی از آن است، در بسیاری افراد سبب ایجاد حالت تهوع می شود.
          </p>
          <figure>
            <img
              src="https://api.shiksho.co/media/content/2023/05/03@2x-large.png"
              alt="انتخاب الیاف طبیعی"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <p>
            نکته: ضمن خودداری از پوشیدن لباس های پلاستیکی با الیاف مصنوعی، از لباس های نخی،
            پنبه، کتان یا ساتن استفاده کنید که با انواع پوست سازگاری دارند.
          </p>
        </div>
      </article>
    </main>
  );
}
