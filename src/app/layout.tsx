import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Baloo_2 } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import FloatingUtilities from "@/components/layout/FloatingUtilities";
import CartDrawer from "@/components/modals/CartDrawer";
import InteractiveModals from "@/components/modals/InteractiveModals";
import PetProfileModal from "@/components/features/PetProfileModal";
import PetFoodFinderModal from "@/components/features/PetFoodFinderModal";
import CompareBarAndModal from "@/components/features/CompareBarAndModal";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const baloo2 = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pawland Petshop — Belanja Kebutuhan Anabul Lengkap & Kirim Instan 2 Jam",
  description:
    "Pusat belanja pakan anjing, kucing, vitamin, pasir higienis, hingga booking dokter hewan & home grooming tersertifikasi. Gratis ongkir & cashback 3% PawClub.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${plusJakarta.variable} ${baloo2.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#111827]">
        <div className="flex min-h-screen flex-col bg-white pb-16 lg:pb-0">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <MobileBottomNav />
        <FloatingUtilities />
        <CartDrawer />
        <InteractiveModals />
        <PetProfileModal />
        <PetFoodFinderModal />
        <CompareBarAndModal />
      </body>
    </html>
  );
}
