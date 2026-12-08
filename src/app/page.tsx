import React from "react";
import { Navbar } from "@/components/Navbar";
import { PortfolioShell } from "@/components/PortfolioShell";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main className="flex-1">
        <PortfolioShell />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
