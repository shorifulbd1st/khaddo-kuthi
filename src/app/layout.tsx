import type { Metadata } from "next";
import { Geist, Hind_Siliguri, Inter } from "next/font/google";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { CartTab } from "@/components/cart/cart-tab";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { TopBar } from "@/components/layout/top-bar";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

// Inter and Geist have no Bengali glyphs, such as the ৳ sign.
const bengali = Hind_Siliguri({
  variable: "--font-bengali",
  subsets: ["bengali"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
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
      className={`${inter.variable} ${geist.variable} ${bengali.variable} h-full antialiased`}
    >
      <body className="isolate flex min-h-full flex-col">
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
