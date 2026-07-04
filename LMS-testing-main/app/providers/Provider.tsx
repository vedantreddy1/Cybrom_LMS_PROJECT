"use client";

import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";
import NextAuthProvider from "./NextAuthProvider";

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <NextAuthProvider>{children}</NextAuthProvider>
      <Toaster position="top-right" />
    </ThemeProvider>
  );
}
