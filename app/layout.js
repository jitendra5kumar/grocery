import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/redux/StoreProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import CartDrawer from "@/features/cart/CartDrawer";
import AddedToast from "@/features/cart/AddedToast";
import JsonLd from "@/components/ui/JsonLd";
import { siteConfig } from "@/data/site";
import { localBusinessSchema, websiteSchema } from "@/lib/seo";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — South Indian Grocery Store in R.K. Puram, New Delhi`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "South Indian grocery Delhi",
    "South Indian store R.K. Puram",
    "grocery store Mohammadpur",
    "supermarket R K Puram",
    "idli rice Delhi",
    "sambar powder Delhi",
    "Kerala banana chips Delhi",
    "online grocery WhatsApp order Delhi",
    "Anil Super Shopee",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Your Favourite South Indian Grocery Store, Now Online`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero/hero.jpg",
        width: 1920,
        height: 1080,
        alt: "Fresh South Indian groceries at Anil Super Shopee",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — South Indian Grocery Store`,
    description: siteConfig.description,
    images: ["/images/hero/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: true, address: true },
  category: "shopping",
};

export const viewport = {
  themeColor: "#f47216",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${outfit.variable}`}>
      <body className="min-h-screen">
        <JsonLd data={localBusinessSchema()} />
        <JsonLd data={websiteSchema()} />
        <StoreProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <AddedToast />
          <FloatingWhatsApp />
        </StoreProvider>
      </body>
    </html>
  );
}
