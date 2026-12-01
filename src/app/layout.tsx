import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileTabBar from "@/components/MobileTabBar";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import {
  BRAND_NAME,
  FOUNDER_NAME,
  FOUNDER_TITLE,
  EMAIL_CONTACT,
  WHATSAPP_DISPLAY,
  SOCIAL_LINKS,
  KARACHI_AREAS,
} from "@/lib/utils";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#F97316",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.digizier.com"),
  title: {
    default: `${BRAND_NAME} — Digital Marketing & AI Agency Karachi`,
    template: `%s | ${BRAND_NAME}`,
  },
  description:
    "Karachi digital marketing & AI automation agency. Meta & Google Ads, WhatsApp AI bots, n8n workflows & Next.js websites with transparent PKR pricing.",
  alternates: {
    canonical: "https://www.digizier.com/",
  },
  authors: [{ name: FOUNDER_NAME, url: "https://www.digizier.com" }],
  creator: FOUNDER_NAME,
  publisher: BRAND_NAME,
  icons: {
    icon: "/icon.png",
    shortcut: "/favicon.ico",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "https://www.digizier.com/",
    title: `${BRAND_NAME} — Digital Marketing & AI Automation Agency in Karachi`,
    description:
      "Scale customer acquisition in Karachi and globally with performance Meta & Google Ads, custom WhatsApp AI chatbots, n8n automation, and Next.js websites.",
    siteName: BRAND_NAME,
    images: [
      {
        url: "/images/nadir-habib.jpg",
        width: 1024,
        height: 1024,
        alt: `${FOUNDER_NAME} - ${FOUNDER_TITLE}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} — Digital Marketing & AI Automation Agency in Karachi`,
    description:
      "High-ROAS Meta/Google ads, WhatsApp AI chatbots, and n8n automation in Karachi by Nadir Habib.",
    images: ["/images/nadir-habib.jpg"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.digizier.com/#website",
        url: "https://www.digizier.com/",
        name: BRAND_NAME,
        description:
          "Digital marketing and AI automation agency in Karachi, Pakistan.",
        inLanguage: "en-PK",
        publisher: {
          "@id": "https://www.digizier.com/#organization",
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://www.digizier.com/#organization",
        name: BRAND_NAME,
        url: "https://www.digizier.com",
        logo: "https://www.digizier.com/logo.png",
        image: "https://www.digizier.com/images/nadir-habib.jpg",
        description:
          "Digital marketing and AI automation agency in Karachi, Pakistan specializing in performance Meta & Google Ads, bilingual WhatsApp AI chatbots, n8n workflow automation, and high-speed Next.js websites.",
        email: EMAIL_CONTACT,
        telephone: WHATSAPP_DISPLAY,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Karachi",
          addressRegion: "Sindh",
          postalCode: "75500",
          addressCountry: "PK",
        },
        serviceArea: {
          "@type": "GeoCircle",
          geoMidpoint: {
            "@type": "GeoCoordinates",
            latitude: 24.8607,
            longitude: 67.0011,
          },
          geoRadius: "50000",
        },
        sameAs: [
          SOCIAL_LINKS.linkedin,
          SOCIAL_LINKS.facebook,
          SOCIAL_LINKS.instagram,
          SOCIAL_LINKS.youtube,
        ],
        areaServed: [
          ...KARACHI_AREAS.map((area) => `${area}, Karachi`),
          "Karachi",
          "Pakistan",
          "United Arab Emirates",
          "United Kingdom",
          "United States",
          "Worldwide",
        ],
        knowsAbout: [
          "Digital Marketing",
          "Performance Advertising",
          "Meta Ads",
          "Google Ads",
          "AI Agents",
          "WhatsApp AI Chatbots",
          "n8n Workflow Automation",
          "Business Process Automation",
          "Next.js Web Development",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "21:00",
          },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: WHATSAPP_DISPLAY,
          contactType: "customer service",
          email: EMAIL_CONTACT,
          availableLanguage: ["English", "Urdu"],
        },
        founder: {
          "@id": "https://www.digizier.com/#founder",
        },
        priceRange: "PKR 15,000 - PKR 150,000+",
      },
      {
        "@type": "Person",
        "@id": "https://www.digizier.com/#founder",
        name: FOUNDER_NAME,
        jobTitle: FOUNDER_TITLE,
        worksFor: {
          "@id": "https://www.digizier.com/#organization",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Karachi",
          addressRegion: "Sindh",
          postalCode: "75500",
          addressCountry: "PK",
        },
        url: "https://www.digizier.com/about/",
        sameAs: [
          SOCIAL_LINKS.linkedin,
          SOCIAL_LINKS.facebook,
          SOCIAL_LINKS.instagram,
          SOCIAL_LINKS.youtube,
        ],
      },
      {
        "@type": "ItemList",
        "@id": "https://www.digizier.com/#sitelinks",
        name: "Digizier Navigation Links",
        itemListElement: [
          {
            "@type": "SiteNavigationElement",
            position: 1,
            name: "Karachi Agency",
            description: "Digital marketing and AI automation services across Karachi",
            url: "https://www.digizier.com/digital-marketing-agency-karachi/",
          },
          {
            "@type": "SiteNavigationElement",
            position: 2,
            name: "Services",
            description: "Meta/Google ads, WhatsApp AI bots, n8n workflows, web & BPA",
            url: "https://www.digizier.com/services/",
          },
          {
            "@type": "SiteNavigationElement",
            position: 3,
            name: "PKR Pricing",
            description: "Transparent starting PKR pricing for marketing, AI & web",
            url: "https://www.digizier.com/pricing/",
          },
          {
            "@type": "SiteNavigationElement",
            position: 4,
            name: "Selected Work",
            description: "Client case studies, ad results, and automation pipelines",
            url: "https://www.digizier.com/portfolio/",
          },
          {
            "@type": "SiteNavigationElement",
            position: 5,
            name: "Guides & Cost Breakdown",
            description: "Practical Karachi cost guides on chatbots, ads, n8n & websites",
            url: "https://www.digizier.com/blog/",
          },
          {
            "@type": "SiteNavigationElement",
            position: 6,
            name: "Book Strategy Call",
            description: "Book a 30-minute discovery call with Nadir Habib",
            url: "https://www.digizier.com/appointment-booking/",
          },
        ],
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        {/* Google tag (gtag.js) GA4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-040NSPHEXQ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-040NSPHEXQ');
          `}
        </Script>

        {/* Structured Data (Schema.org JSON-LD) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-texture-lines min-h-screen flex flex-col text-neutral-900 antialiased has-bottom-bar">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <MobileTabBar />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
