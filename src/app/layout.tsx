import type { Metadata, Viewport } from 'next';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BottomNav } from '@/components/BottomNav';
import { CartDrawer } from '@/components/CartDrawer';
import { QuickAddModal } from '@/components/QuickAddModal';

export const metadata: Metadata = {
  title: {
    default: 'شیک‌شو؛ فروشگاه آنلاین پوشاک زنانه',
    template: '%s | شیک‌شو',
  },
  description:
    'شیک شو از سال ۱۳۹۲ در حوزه تولید لباس زنانه فعالیت می‌کند. هر فصل ترندهای رنگی و مدل‌های روز دنیا را رصد و تحلیل می‌کنیم تا آنچه با سلیقه و فرهنگ ایرانی تناسب دارد، با بالاترین استانداردهای کیفی تولید و عرضه شود.',
  applicationName: 'شیک‌شو',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/icons/ss/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  appleWebApp: {
    capable: true,
    title: 'Shiksho',
    statusBarStyle: 'default',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#141414' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="/fonts/shiksho/style.css" />
      </head>
      <body className="page-with-nav flex min-h-full flex-col bg-background text-foreground">
        <StoreProvider>
          <AnnouncementBar />
          <Header />
          <div className="site-frame">{children}</div>
          <Footer />
          <BottomNav />
          <CartDrawer />
          <QuickAddModal />
        </StoreProvider>
      </body>
    </html>
  );
}
