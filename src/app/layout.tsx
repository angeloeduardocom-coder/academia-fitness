import type { Metadata } from "next"
import { Geist } from "next/font/google"
import Script from "next/script"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })

export const metadata: Metadata = {
  title: "Academia Fitness",
  description: "Sua academia completa com os melhores produtos e planos",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-gray-50">
        {children}
        <Script
          src={`https://chat.botplugin.com.br/widget.js?key=${process.env.BOTPLUGIN_KEY}`}
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
