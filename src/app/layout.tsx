import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '智获客 - 小微电商AI获客专家',
  description: '帮助小微电商企业通过 OpenClaw 实现自动获客，节省人工与营销成本',
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🎯</text></svg>',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  )
}
