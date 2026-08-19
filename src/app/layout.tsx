import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#2563eb',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

const SITE_URL = 'https://busandong-meals.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: '부산동고 급식 알리미 | 부산동고등학교 오늘 뭐 나와?',
    template: '%s | 부산동고 급식',
  },
  description:
    '부산광역시 부산동고등학교(부산동고) 매일 실시간 급식 메뉴, 중식/석식 식단표, 칼로리(kcal), 식품 알레르기 안심 정보 및 주간 식단표를 제공하는 공식 데이터 기반 웹앱입니다.',
  keywords: [
    '부산동고',
    '부산동고 급식',
    '부산동고등학교',
    '부산동고등학교 급식',
    '부산동고 식단표',
    '부산동고 점심',
    '부산동고 저녁',
    '부산동고 석식',
    '부산동고 중식',
    '부산동고 오늘 급식',
    '부산동고등학교 식단',
    '부산동고 급식표',
  ],
  authors: [{ name: '부산동고 급식 알리미' }],
  creator: '부산동고 급식 알리미',
  publisher: '부산동고 급식 알리미',
  formatDetection: {
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: '부산동고 급식 알리미 | 오늘 부산동고 뭐 나오지?',
    description:
      '부산동고등학교 실시간 중식/석식 식단표, 칼로리, 인기 메뉴 및 알레르기 성분을 확인해보세요!',
    url: SITE_URL,
    siteName: '부산동고 급식 알리미',
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '부산동고 급식 알리미',
    description: '부산동고등학교 매일 중식/석식 급식 식단표 실시간 조회',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: '부산동고 급식 알리미',
    url: SITE_URL,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'All',
    description:
      '부산광역시 부산동고등학교(부산동고) 실시간 급식 메뉴 및 식단표 조회 서비스',
    author: {
      '@type': 'Organization',
      name: '부산동고 급식 알리미',
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'KRW',
    },
    about: {
      '@type': 'EducationalOrganization',
      name: '부산동고등학교',
      alternateName: ['부산동고', 'Busan Dong High School'],
      address: {
        '@type': 'PostalAddress',
        streetAddress: '동성로30번길 36',
        addressLocality: '부산진구',
        addressRegion: '부산광역시',
        postalCode: '47310',
        addressCountry: 'KR',
      },
    },
  };

  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col selection:bg-blue-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
