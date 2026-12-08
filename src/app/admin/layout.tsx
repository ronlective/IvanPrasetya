import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import type { ReactNode } from "react";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Admin Dashboard | Ivan Prasetya CMS",
  description:
    "Panel admin TailAdmin untuk mengelola proyek, sertifikat, profil, pengalaman, eksplorasi UI, dan pesan masuk portofolio Ivan Prasetya.",
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${outfit.variable} tailadmin-root font-outfit min-h-dvh bg-gray-50 text-gray-800 antialiased dark:bg-gray-900 dark:text-white/90`}
    >
      {children}
    </div>
  );
}
