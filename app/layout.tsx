import type React from "react"
import type { Metadata } from "next"
import { Bodoni_Moda, Montserrat } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import { NewsletterPopup } from "@/components/newsletter-popup"
import "./globals.css"

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://thenorthside10.com"),
  title: {
    default: "Northside 10 - Alexandria VA Restaurant | Southern Comfort Food & Craft Cocktails",
    template: "%s | Northside 10",
  },
  description:
    "Northside 10 restaurant in Alexandria, VA - Experience bold Southern-inspired comfort food in a laid-back atmosphere. Daily specials, weekend brunch, craft cocktails, and warm hospitality. Located in the heart of Alexandria, Virginia. Dine-in or catering available.",
  keywords: [
    "Northside 10",
    "Northside 10 restaurant",
    "Northside 10 Alexandria",
    "southern food Alexandria VA",
    "southern restaurant Alexandria",
    "southern comfort food Alexandria VA",
    "Del Ray restaurant",
    "Del Ray restaurants",
    "Del Ray dining",
    "best restaurant Del Ray",
    "best southern food Alexandria",
    "restaurants near me Alexandria VA",
    "Alexandria VA restaurant",
    "Alexandria Virginia dining",
    "comfort food Alexandria",
    "brunch Alexandria VA",
    "weekend brunch Del Ray",
    "craft cocktails Alexandria",
    "catering Alexandria VA",
    "southern food catering Virginia",
    "private dining Alexandria",
    "daily specials Alexandria",
    "American restaurant Alexandria VA",
    "family restaurant Alexandria",
    "bar and grill Alexandria VA",
    "soul food Alexandria VA",
    "fried chicken Alexandria",
    "southern cooking near me",
  ],
  authors: [{ name: "Northside 10" }],
  creator: "Northside 10",
  publisher: "Northside 10",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/images/northside-logo.001.png" },
      { url: "/images/northside-logo-red.png", type: "image/png" },
    ],
    apple: [{ url: "/images/northside-logo.001.png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.thenorthside10.com",
    siteName: "Northside 10",
    title: "Northside 10 - Southern Comfort Food in Alexandria, VA",
    description:
      "Good people, cold drinks, big moments. Southern comfort food, craft cocktails, and weekend brunch in Del Ray, Alexandria VA.",
    images: [
      {
        url: "https://www.thenorthside10.com/images/og-northside.png",
        width: 1200,
        height: 630,
        alt: "Northside 10 - Southern Comfort Food & Craft Cocktails in Alexandria, VA",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Northside 10 - Southern Comfort Food in Alexandria, VA",
    description:
      "Good people, cold drinks, big moments. Bold Southern comfort food and craft cocktails in Del Ray, Alexandria.",
    images: ["https://www.thenorthside10.com/images/og-northside.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "0_LcPR5U7xUKPSXYrUlrwom7LfyN8VWnfZIgEBjAa64",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics - placed immediately after head per Google's instructions */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-TPRER5ET1R"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-TPRER5ET1R');
          `}
        </Script>

        {/* Structured Data - Restaurant Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              "name": "Northside 10",
              "alternateName": "Northside 10 Restaurant",
              "description": "Southern comfort food restaurant in Del Ray, Alexandria, VA. Bold flavors, weekend brunch, daily specials, craft cocktails, and warm hospitality.",
              "image": [
                "https://www.thenorthside10.com/images/northside-logo-red.png",
                "https://www.thenorthside10.com/images/og-northside.png"
              ],
              "url": "https://thenorthside10.com",
              "telephone": "+1-703-888-0032",
              "email": "northside10va@gmail.com",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "10 East Glebe Road",
                "addressLocality": "Alexandria",
                "addressRegion": "VA",
                "postalCode": "22305",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "38.8339",
                "longitude": "-77.0565"
              },
              "priceRange": "$$",
              "servesCuisine": ["Southern", "American", "Comfort Food", "Soul Food", "Brunch"],
              "menu": "https://thenorthside10.com/menus",
              "hasMenu": {
                "@type": "Menu",
                "url": "https://thenorthside10.com/menus",
                "name": "Northside 10 Menu"
              },
              "acceptsReservations": "True",
              "reservations": {
                "@type": "ReserveAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "https://www.opentable.com/r/northside-10-alexandria",
                  "actionPlatform": ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"]
                }
              },
              "paymentAccepted": "Cash, Credit Card, Debit Card",
              "currenciesAccepted": "USD",
              "areaServed": {
                "@type": "City",
                "name": "Alexandria",
                "containedInPlace": {
                  "@type": "State",
                  "name": "Virginia"
                }
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"],
                  "opens": "11:30",
                  "closes": "22:30"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Friday",
                  "opens": "11:30",
                  "closes": "23:30"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Saturday",
                  "opens": "10:00",
                  "closes": "23:30"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Sunday",
                  "opens": "10:00",
                  "closes": "22:30"
                }
              ],
              "sameAs": [
                "https://www.facebook.com/northside10delray",
                "https://www.instagram.com/northside10va/",
                "https://www.opentable.com/r/northside-10-alexandria"
              ]
            })
          }}
        />
      </head>
      <body className={`${montserrat.variable} ${bodoniModa.variable} font-sans antialiased`}>
        {children}
        <NewsletterPopup />
        <Analytics />
        
        {/* inKind Partnership Script */}
        <Script
          src="https://inkindscript.com/inkind.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
