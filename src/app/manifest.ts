import type { MetadataRoute } from 'next';
import { withBase } from '@/lib/paths';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: withBase('/') || '/',
    name: 'شیک‌شو',
    short_name: 'Shiksho',
    description:
      'شیک شو از سال ۱۳۹۲ در حوزه تولید لباس زنانه فعالیت می‌کند. هر فصل ترندهای رنگی و مدل‌های روز دنیا را رصد و تحلیل می‌کنیم تا آنچه با سلیقه و فرهنگ ایرانی تناسب دارد، با بالاترین استانداردهای کیفی تولید و عرضه شود.',
    start_url: withBase('/') || '/',
    scope: withBase('/') || '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    lang: 'fa',
    dir: 'rtl',
    icons: [
      { src: withBase('/icons/ss/icon-72.png'), sizes: '72x72', type: 'image/png', purpose: 'any' },
      { src: withBase('/icons/ss/icon-96.png'), sizes: '96x96', type: 'image/png', purpose: 'any' },
      { src: withBase('/icons/ss/icon-128.png'), sizes: '128x128', type: 'image/png', purpose: 'any' },
      { src: withBase('/icons/ss/icon-144.png'), sizes: '144x144', type: 'image/png', purpose: 'any' },
      { src: withBase('/icons/ss/icon-152.png'), sizes: '152x152', type: 'image/png', purpose: 'any' },
      { src: withBase('/icons/ss/icon-192.png'), sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: withBase('/icons/ss/icon-384.png'), sizes: '384x384', type: 'image/png', purpose: 'any' },
      { src: withBase('/icons/ss/icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: withBase('/icons/ss/icon-maskable-192.png'), sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: withBase('/icons/ss/icon-maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
