import type { Metadata } from "next";
import { Inter, Lato, Plus_Jakarta_Sans, Poppins } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import { PortfolioContentProvider } from "@/components/PortfolioContentProvider";
import "./globals.css";
import { cn } from "@/lib/utils";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-hero",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ivan Prasetya | UI/UX Designer, Web Developer & Prompt Engineer",
  description:
    "Portofolio pribadi Ivan Prasetya: UI/UX Designer, Web Developer, dan Prompt Engineer. Desain antarmuka Figma, aplikasi Next.js, dan rekayasa prompt AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={cn(plusJakartaSans.variable, poppins.variable, inter.variable, lato.variable)}
    >
      <body className="min-h-dvh bg-white text-[#202020] antialiased selection:bg-[#0041E8] selection:text-white">
        <PortfolioContentProvider>
          <MotionProvider>{children}</MotionProvider>
        </PortfolioContentProvider>
      </body>
    </html>
  );
}
