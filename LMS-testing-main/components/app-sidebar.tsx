"use client";

import * as React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import { adminNavLinks } from "@/lib/nav";
import { GalleryVerticalEnd } from "lucide-react";
import { LucideIcon } from "lucide-react";
import { useSession } from "next-auth/react";

// ✅ Type fix for NavMain items
interface NavItem {
  title: string;
  url: string;
  icon?: LucideIcon;
  isActive?: boolean;
  isClickable?: boolean;
  items?: NavItem[];
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { data: session, status } = useSession();
  console.log("SESSION", session?.user);

  // ✅ Recursive function to map children safely
  // console.log(
  //   "ADMIN NAV LINKS",
  //   adminNavLinks.map((item) => item.title),
  // );
  const mapNavLinks = (links: any[]): NavItem[] =>
    links.map((link) => {
      const hasChildren = Array.isArray(link.children) && link.children.length > 0;

      if (!hasChildren) {
        return {
          title: link.title,
          url: link.href || "#",
          icon: link.icon,
          isClickable: true,
        };
      }

      return {
        title: link.title,
        url: link.href || "#",
        icon: link.icon,
        isClickable: false,
        items: mapNavLinks(link.children),
      };
    });


const userPermissions = ((session?.user as any)?.permissions as string[]) || [];

console.log("PERMISSIONS", userPermissions);
  // ✅ Transform adminNavLinks into NavMain format
  
  
  // const navMainItems: NavItem[] = mapNavLinks(adminNavLinks);
const filteredLinks = adminNavLinks.filter(
  (item) => !item.permission || userPermissions.includes(item.permission),
);

const navMainItems: NavItem[] = mapNavLinks(filteredLinks);

  // console.log(
  //   "NAV MAIN ITEMS",
  //   navMainItems.map((item) => item.title),
  // );

  // ✅ Get logged-in user data from session
  const user = session?.user
    ? {
        name: session.user.name || "User",
        email: session.user.email || "No email",
        avatar:
          session.user.image ||
          "/default-avatar.png", // Fallback image if none
      }
    : {
        name: "Guest",
        email: "guest@example.com",
        avatar: "/default-avatar.png",
      };

  // ✅ Team info (static for now)
  const teams = [
    {
      name: "Cybrom Technology",
      logo: GalleryVerticalEnd,
      plan: "Admin Panel",
    },
  ];

  return (
    <Sidebar collapsible="icon" {...props}>
      {/* Header */}
      <SidebarHeader>
        <TeamSwitcher teams={teams} />
      </SidebarHeader>

      {/* Main Navigation */}
      <SidebarContent>
        <NavMain items={navMainItems} />
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>

      {/* Collapsible Rail */}
      <SidebarRail />
    </Sidebar>
  );
}
