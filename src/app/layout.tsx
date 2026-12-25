import type { Metadata } from "next";
import { Hind_Siliguri, Inter, Playfair_Display } from "next/font/google";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { CartTab } from "@/components/cart/cart-tab";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

// Inter and Playfair have no Bengali glyphs; product names use this one.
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
      className={`${inter.variable} ${playfair.variable} ${bengali.variable} h-full antialiased`}
    >
      <body className="isolate flex min-h-full flex-col">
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
