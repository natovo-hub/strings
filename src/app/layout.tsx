import type { Metadata, Viewport } from "next"
import { Bebas_Neue, Inter } from "next/font/google"
import ServiceWorkerRegistration from "@/components/ui/ServiceWorkerRegistration"
import IOSInstallPrompt from "@/components/ui/IOSInstallPrompt"
import "./globals.css"

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#080808",
}

export const metadata: Metadata = {
  title: "Strings",
  description: "Your personal concert.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Strings",
  },
  formatDetection: { telephone: false },
  other: { "mobile-web-app-capable": "yes" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full ${bebas.variable} ${inter.variable}`}>
      <body className="h-full antialiased overflow-hidden">
        <ServiceWorkerRegistration />
        {children}
        <IOSInstallPrompt />
      </body>
    </html>
  )
}
