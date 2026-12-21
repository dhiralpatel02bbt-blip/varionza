import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteMotion from "@/components/SiteMotion";
import { Suspense } from "react";
import "lenis/dist/lenis.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "VARIONZA - Shopify Product Customization",
    template: "%s | VARIONZA",
  },
  description: "VARIONZA helps Shopify merchants create flexible product options and customization experiences.",
  icons: {
    icon: "/images/varionza-app-logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Suspense fallback={<div className="h-[76px] border-b border-[#E8E8E8] bg-white" />}>
          <Header />
        </Suspense>
        <Suspense fallback={<div className="flex flex-1 flex-col"><main className="flex-1">{children}</main><Footer /></div>}>
          <SiteMotion>
            <main className="flex-1">{children}</main>
            <Footer />
          </SiteMotion>
        </Suspense>
      </body>
    </html>
  );
}
