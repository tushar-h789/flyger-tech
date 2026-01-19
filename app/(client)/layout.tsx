import Footer from "@/components/common/footer";
import Header from "@/components/common/home/Header";
import React from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-hidden w-full">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
