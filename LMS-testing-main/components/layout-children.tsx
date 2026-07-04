"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/ui/navbar";
import Footer from "@/app/admin/firstPage/footer/page";

import { ReactNode } from "react";

export default function LayoutChildren({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />     
      {children}
      <Footer />
    </>
  );
}

