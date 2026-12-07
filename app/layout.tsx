import type { Metadata } from 'next'
import './globals.css'

// 英文字型改用 <link> 直接向 Google Fonts 載入，不在建置時下載
// （next/font/google 在 Next 14 讀不懂 Google 現在的字型 CSS，會讓建置失敗）
const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400&family=Playfair+Display:ital,wght@0,400;0,500;1,400;1,500&display=swap'

export const metadata: Metadata = {
  title: 'SOULSCENT 嗅嗅 · T1 香遇記錄',
  description: '你的嗅覺肖像，從這裡開始。',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-TW">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/max32002/swei-spring@2.026/css/swei-spring-cjk-subset.css"
          crossOrigin="anonymous"
        />
        {/* 保留原本 next/font 提供的兩個 CSS 變數名稱，頁面裡的 var(--font-…) 不用改 */}
        <style>{`:root{--font-playfair:'Playfair Display';--font-dm-sans:'DM Sans';}`}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
