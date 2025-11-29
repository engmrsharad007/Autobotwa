import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AutoBotWa - WhatsApp Business Automation Platform",
  description:
    "Automate your WhatsApp business communication with intelligent automation. Scale customer support, marketing, and sales with 24/7 automated responses.",
  keywords: ["WhatsApp automation", "business messaging", "customer support", "chatbot", "WhatsApp API"],
  authors: [{ name: "AutoBotWa" }],
  creator: "AutoBotWa",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "AutoBotWa - WhatsApp Business Automation",
    description: "Scale your customer communication with intelligent WhatsApp automation",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoBotWa - WhatsApp Business Automation",
    description: "Scale your customer communication with intelligent WhatsApp automation",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
