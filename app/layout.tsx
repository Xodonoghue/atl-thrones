import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://atlthronechairs.com"),
  title: "Throne Chair Rentals Atlanta | ATL Thrones",
  description:
    "Rent white-and-gold throne chairs in Atlanta for $175 per chair for 6 hours. Free delivery, setup and pickup in the service area. Check your event date online.",
  openGraph: {
    type: "website",
    siteName: "ATL Thrones",
    locale: "en_US",
    images: [{ url: "/thrones/throne-white.jpg", width: 3600, height: 2400, alt: "White-and-gold throne chair from ATL Thrones" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/thrones/throne-white.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JLY08T5YQT"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-JLY08T5YQT');
          `}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header/>
        {children}
      </body>
    </html>
  );
}
