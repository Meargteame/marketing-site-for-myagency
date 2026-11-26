import type { Metadata } from "next";
import { Epilogue } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { seo, config } from "@/lib/content";

const epilogue = Epilogue({
  subsets: ["latin"],
  weight: ["400", "500", "900"],
  variable: "--font-epilogue",
  display: "swap",
});

const organizationId = `${config.siteUrl}/#organization`;
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "Groundwork Leads",
      url: config.siteUrl,
      logo: `${config.siteUrl}/groundwork-leads-logo.svg`,
    },
    {
      "@type": "Service",
      "@id": `${config.siteUrl}/#septic-contractor-lead-generation`,
      name: "AI lead generation for septic contractors",
      serviceType: "Septic contractor marketing and lead generation",
      provider: { "@id": organizationId },
      areaServed: { "@type": "Country", name: "United States" },
      description: seo.description,
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: seo.title,
  description: seo.description,
  applicationName: "Groundwork Leads",
  keywords: [
    "septic lead generation",
    "septic contractor marketing",
    "septic replacement leads",
    "pay per closed job",
    "septic system appointments",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: config.siteUrl,
    siteName: "Groundwork Leads",
    title: seo.ogTitle,
    description: seo.ogDescription,
    // Image provided by app/opengraph-image.tsx (file-based convention)
  },
  twitter: {
    card: "summary_large_image",
    title: seo.ogTitle,
    description: seo.ogDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={epilogue.variable} suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}

        {/* ── Analytics (only load when IDs are provided) ────────────────── */}
        {config.googleAnalyticsId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${config.googleAnalyticsId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${config.googleAnalyticsId}');
              `}
            </Script>
          </>
        ) : null}

        {config.metaPixelId ? (
          <>
            <Script id="meta-pixel" strategy="afterInteractive">
              {`
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${config.metaPixelId}');
                fbq('track', 'PageView');
              `}
            </Script>
            <noscript>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                height="1"
                width="1"
                style={{ display: "none" }}
                alt=""
                src={`https://www.facebook.com/tr?id=${config.metaPixelId}&ev=PageView&noscript=1`}
              />
            </noscript>
          </>
        ) : null}
      </body>
    </html>
  );
}
