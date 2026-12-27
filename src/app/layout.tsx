import type { Metadata } from "next";
import { Anek_Bangla, Geist, Instrument_Sans } from "next/font/google";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { CartTab } from "@/components/cart/cart-tab";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { TopBar } from "@/components/layout/top-bar";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { BrandLoader } from "@/components/loader/brand-loader";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

// Instrument Sans and Geist have no Bengali glyphs, such as the ৳ sign.
const bengali = Anek_Bangla({
  variable: "--font-bengali",
  subsets: ["bengali"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Khaddo Kuthi | Goodness from Our Land",
    template: "%s | Khaddo Kuthi",
  },
  description: "Natural food from Bangladesh, delivered to your home.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${instrument.variable} ${geist.variable} ${bengali.variable} h-full antialiased`}
    >
      <body className="isolate flex min-h-full flex-col">
        <BrandLoader />
        <TopBar />
        <Header />
        {children}
        <Footer />
        <CartTab />
        <CartDrawer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
