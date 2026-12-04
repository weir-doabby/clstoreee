import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'راهنمای شستشو و نگهداری',
};

export default function CareGuidePage() {
  return (
    <main className="page-shell page-shell-narrow page-shell-nav-clear">
      <h1 className="cms-title">راهنمای شستشو و نگهداری</h1>
      <article dir="rtl" lang="fa" className="cms-body">
        <div className="wp-page">
          <div className="cms-guide">
            <p>
              <small>Care Guide</small>
            </p>
            <p>
              نگهداری صحیح از لباس، عمر آن را چند برابر می‌کند. در این راهنما روش درست
              شستشو، خشک کردن و اتو کشیدن هر دسته از لباس‌های ما را بر اساس جنس پارچه
              آورده‌ایم.
            </p>
            <hr />
            <ul>
              <li>
                <i className="fa-temperature-half" aria-hidden="true" /> هرگز داغ‌تر از
                دمای مشخص‌شده روی برچسب نشویید
              </li>
              <li>
                <i className="fa-arrows-rotate" aria-hidden="true" /> تمام لباس‌ها را پشت
                و رو بشویید
              </li>
              <li>
                <i className="fa-circle-half-stroke" aria-hidden="true" /> رنگ‌های روشن و
                تیره را همیشه جدا بشویید
              </li>
              <li>
                <i className="fa-jug-detergent" aria-hidden="true" /> مقدار مناسب مایع
                لباسشویی استفاده کنید — کمتر از آنچه فکر می‌کنید
              </li>
            </ul>

            <article>
              <h2>
                <i className="fa-shirt-tank-top fa-2x" aria-hidden="true" /> تاپ و تی‌شرت
                کشی
              </h2>
              <p>تاپ، کراپ، تی‌شرت کشی</p>
              <ul>
                <li>شستشو با آب سرد، حداکثر ۳۰ درجه</li>
                <li>چرخه ملایم ماشین لباسشویی</li>
                <li>برای حفظ کشسانی، هرگز نچلانید</li>
                <li>روی سطح صاف خشک کنید، آویزان نکنید</li>
                <li>اتو از پشت لباس با حرارت کم</li>
                <li>از خشک‌کن برقی استفاده نکنید</li>
              </ul>
              <p>
                <strong>نکته:</strong> آویزان کردن لباس مرطوب، یقه و شانه‌ها را به‌مرور کش
                می‌آورد.
              </p>
            </article>

            <article>
              <h2>
                <i className="fa-shirt fa-2x" aria-hidden="true" /> تی‌شرت پنبه‌ای ساده
              </h2>
              <p>تی‌شرت‌های ساده‌ی پنبه‌ای</p>
              <ul>
                <li>شستشو با آب سرد یا حداکثر ۳۰ درجه</li>
                <li>پشت و رو بشویید تا چاپ آسیب نبیند</li>
                <li>در شستشوی اول به‌تنهایی بشویید</li>
                <li>خشک کردن در سایه، دور از آفتاب مستقیم</li>
                <li>اتو در حالت کمی مرطوب برای نتیجه بهتر</li>
                <li>از سفیدکننده استفاده نکنید</li>
              </ul>
              <p>
                <strong>نکته:</strong> پنبه در شستشوی اول ممکن است تا ۵ درصد جمع‌شدگی
                طبیعی داشته باشد.
              </p>
            </article>

            <article>
              <h2>
                <i className="fa-jeans-straight fa-2x" aria-hidden="true" /> شومیز،
                شلوار، دامن
              </h2>
              <p>شومیز، شلوار، دامن، مانتو</p>
              <ul>
                <li>شستشو در دمای حداکثر ۳۰ درجه</li>
                <li>رنگ‌های روشن و تیره را جدا بشویید</li>
                <li>بلافاصله بعد از اتمام چرخه از ماشین دربیاورید</li>
                <li>خشک کردن در سایه با جریان هوای ملایم</li>
                <li>اتو با بخار برای از بین بردن چروک</li>
                <li>از سفیدکننده و وایتکس استفاده نکنید</li>
              </ul>
              <p>
                <strong>نکته:</strong> رنگ‌دهی جزئی در شستشوی اول طبیعی است؛ به‌تنهایی
                بشویید.
              </p>
            </article>

            <article>
              <h2>
                <i className="fa-user-hoodie fa-2x" aria-hidden="true" /> هودی و پلیور
              </h2>
              <p>هودی، پلیور، سویشرت</p>
              <ul>
                <li>از داخل بشویید، به‌ویژه با چاپ یا گلدوزی</li>
                <li>چرخه ملایم با آب سرد</li>
                <li>قبل از شستشو همه زیپ‌ها را ببندید</li>
                <li>روی سطح صاف خشک کنید، نه آویزان</li>
                <li>اتو فقط از پشت و در صورت لزوم</li>
                <li>با لباس‌های زبر و زیپ‌دار در یک چرخه نشویید</li>
              </ul>
              <p>
                <strong>نکته:</strong> هرگز روی چاپ، گلدوزی یا قسمت‌های براق اتو نکشید.
              </p>
            </article>

            <article>
              <h2>
                <i className="fa-person-running-fast fa-2x" aria-hidden="true" /> ست
                ورزشی و لگ
              </h2>
              <p>لگ، نیم‌تنه، ست‌های ورزشی</p>
              <ul>
                <li>شستشو فقط با آب سرد</li>
                <li>از داخل بشویید برای تمیزی بهتر</li>
                <li>هرگز از نرم‌کننده استفاده نکنید</li>
                <li>بعد از تمرین بلافاصله بشویید یا پهن کنید</li>
                <li>خشک کردن طبیعی، بدون خشک‌کن برقی</li>
              </ul>
              <p>
                <strong>نکته:</strong> نرم‌کننده روی الیاف لایه می‌نشاند و خاصیت جذب
                رطوبت پارچه را از بین می‌برد.
              </p>
            </article>

            <article>
              <h2>
                <i className="fa-shirt-long-sleeve fa-2x" aria-hidden="true" /> کت و
                شلوار رسمی
              </h2>
              <p>کت، جلیقه، شلوار رسمی</p>
              <ul>
                <li>ترجیحاً به خشک‌شویی تخصصی سپرده شود</li>
                <li>در صورت شستشوی خانگی، با دست و آب سرد</li>
                <li>از چلاندن و فشردن خودداری کنید</li>
                <li>روی چوب‌رخت مناسب آویزان کنید تا فرم حفظ شود</li>
                <li>اتو با بخار و از روی یک پارچه نازک محافظ</li>
                <li>در جای خنک و تاریک نگهداری کنید</li>
              </ul>
              <p>
                <strong>نکته:</strong> اتو مستقیم بدون پارچه محافظ، باعث براق شدن دائمی
                پارچه می‌شود.
              </p>
            </article>

            <p>
              <small>
                شرایط نگهداری ممکن است بسته به رنگ و ترکیب دقیق پارچه متفاوت باشد — همیشه
                برچسب داخل لباس را بررسی کنید.
              </small>
            </p>
          </div>
        </div>
      </article>
    </main>
  );
}
