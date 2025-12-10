import React from "react"
import type { Metadata } from "next"

import { Analytics } from "@vercel/analytics/next"
import "./globals.css"



export const metadata: Metadata = {
  title: "甲骨文AI共享平台 - Oracle Bone Script AI Sharing Platform",
  description: "中国甲骨文翻译与研究平台",
  generator: "jgw.app",
  icons: {
    icon: [
      {
        url: "/myzr(1).jpg",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/myzr(1).jpg",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/myzr(1).jpg",
        type: "image/svg+xml",
      },
    ],
    apple: "/myzr(1).jpg",
  },
}

// ScrollToTop组件将在单独的文件中创建
import ScrollToTop from './scroll-to-top'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased font-sans">
        <ScrollToTop />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
