import React from "react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import WhatsAppCTA from "@/components/landing/WhatsAppCTA";
import { isStudyVisible } from "@/lib/siteSettings";

export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const showStudy = await isStudyVisible();

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar showStudy={showStudy} />
      <main className="flex-grow pt-16">{children}</main>
      <Footer showStudy={showStudy} />
      <WhatsAppCTA />
    </div>
  );
}
