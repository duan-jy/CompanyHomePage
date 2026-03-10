import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: '富东旺机械有限公司 - 专业机械设备制造商',
  description: '富东旺机械有限公司是一家专业从事机械设备研发、生产和销售的现代化企业。我们致力于为客户提供高品质的机械解决方案。',
  keywords: '机械设备,工业机械,自动化设备,富东旺机械',
}

export const viewport: Viewport = {
  themeColor: '#1e40af',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
