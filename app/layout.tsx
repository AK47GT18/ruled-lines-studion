import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import PageTransition from "@/components/PageTransition";
import CookieConsent from "@/components/CookieConsent";
import ScrollMotionObserver from "@/components/ScrollMotionObserver";
import ScrollToTop from "@/components/ScrollToTop";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ruled Lines Studio — Architecture & Spatial Engineering, Malawi",
  description:
    "Ruled Lines Studio is a Lilongwe, Malawi architectural practice designing contemporary residences, spatial engineering, and precision-ruled environments.",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakarta.variable} h-full scroll-smooth antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full bg-white text-[#0A0A0A] font-body selection:bg-[#FF4D00] selection:text-white overflow-x-clip"
      >
        <ScrollMotionObserver />
        <PageTransition>{children}</PageTransition>
        <ScrollToTop />
        <CookieConsent />
      </body>
    </html>
  );
}
