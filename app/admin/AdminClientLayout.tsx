"use client";

import { ReactNode, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import Navbar from "@/components/admin-navbar";
import { Montserrat } from "next/font/google";
import { routePermissions } from "@/lib/routePermissions";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
});

export default function AdminClientLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const permissions = ((session?.user as any)?.permissions as string[]) || []; // route blocking from multiple users
  console.log(session?.user);
  useEffect(() => {
    if (pathname !== "/" && status === "unauthenticated") {
      router.push("/");
    }
  }, [status, pathname, router]);

  if (status === "loading") {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Loading...
      </div>
    );
  }
  const matchedRoute = Object.keys(routePermissions)
    .sort((a, b) => b.length - a.length)
    .find((route) => pathname.startsWith(route));

  if (matchedRoute) {
    const requiredPermission = routePermissions[matchedRoute];

    if (!permissions.includes(requiredPermission)) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className="text-3xl font-bold">Unauthorized Access</h1>

            <p className="text-gray-500 mt-2">
              You don't have permission to view this page.
            </p>
          </div>
        </div>
      );
    }
  }

  if (!session && pathname !== "/") return null;

  return (
    <main
      suppressHydrationWarning
      className={`${montserrat.variable} font-sans`}
    >
      <SidebarProvider>
        <div className="flex w-full">
          <AppSidebar />
          <div className="min-h-screen min-w-0 flex-1 overflow-x-clip">
            <Navbar />
            {children}
          </div>
        </div>
      </SidebarProvider>
    </main>
  );
}
