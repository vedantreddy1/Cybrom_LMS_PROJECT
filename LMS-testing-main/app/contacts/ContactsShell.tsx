"use client";

import { ReactNode } from "react";
import Footer from "@/app/admin/firstPage/footer/page";
import Navbar from "@/components/ui/navbar";

export default function ContactsShell({ children }: { children: ReactNode }) {
  return (
    <main>
      <div className="flex w-full bg-[linear-gradient(to_bottom,#141416,#0D0BAA)]">
        <div className="flex-1 min-h-screen">
          <Navbar />
          {children}
          <Footer />
        </div>
      </div>
    </main>
  );
}
