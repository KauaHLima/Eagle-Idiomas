import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree, JetBrains_Mono } from "next/font/google";
import { siteContent } from "@/content/site";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.seo.siteUrl),
  title: siteContent.seo.title,
  description: siteContent.seo.description,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: siteContent.brand.assets.symbolSrc,
    apple: siteContent.brand.assets.symbolSrc,
  },
  openGraph: {
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    url: "/",
    locale: siteContent.seo.locale,
    type: "website",
    siteName: siteContent.brand.name,
    images: [
      {
        url: siteContent.seo.ogImageSrc,
        width: siteContent.seo.ogImageWidth,
        height: siteContent.seo.ogImageHeight,
        alt: siteContent.seo.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    images: [siteContent.seo.ogImageSrc],
  },
};

/**
 * Dados estruturados Schema.org (LanguageSchool) contendo estritamente dados confirmados.
 */
const languageSchoolJsonLd = {
  "@context": "https://schema.org",
  "@type": "LanguageSchool",
  name: siteContent.brand.name,
  url: siteContent.seo.siteUrl,
  telephone: siteContent.contact.whatsapp.e164Phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteContent.contact.address.street,
    addressLocality: siteContent.contact.address.city,
    addressRegion: siteContent.contact.address.state,
    postalCode: siteContent.contact.address.postalCode,
    addressCountry: "BR",
  },
  sameAs: [siteContent.contact.instagram.href],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const safeJsonLdString = JSON.stringify(languageSchoolJsonLd).replace(/</g, "\\u003c");

  return (
    <html
      lang="pt-BR"
      className={`${bricolageGrotesque.variable} ${figtree.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-papel text-tinta">
        <script type="application/ld+json">{safeJsonLdString}</script>
        <a href="#conteudo-principal" className="skip-link">
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
