"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { ChevronRight, type LucideIcon } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import Link from "next/link";

export type NavMainItem = {
  title: string;
  url: string;
  icon?: LucideIcon;
  items?: NavMainItem[];
};

/** Longest href wins so `/admin/programs/create` beats `/admin/programs`. */
function bestMatchingHref(pathname: string, hrefs: string[]): string | undefined {
  const unique = [...new Set(hrefs.filter((h) => h && h !== "#"))];
  unique.sort((a, b) => b.length - a.length);
  for (const href of unique) {
    if (pathname === href) return href;
    if (pathname.startsWith(`${href}/`)) return href;
  }
  return undefined;
}

function collectHrefs(items: NavMainItem[]): string[] {
  const out: string[] = [];
  const walk = (list: NavMainItem[]) => {
    for (const it of list) {
      if (it.url && it.url !== "#") out.push(it.url);
      if (it.items?.length) walk(it.items);
    }
  };
  walk(items);
  return out;
}

export function NavMain({ items }: { items: NavMainItem[] }) {
  const pathname = usePathname() ?? "";

  const allHrefs = React.useMemo(() => collectHrefs(items), [items]);

  const activeHref = React.useMemo(
    () => bestMatchingHref(pathname, allHrefs),
    [pathname, allHrefs]
  );

  return (
    <SidebarGroup>
      <SidebarMenu>
        {items.map((item) => {
          const subItems = item.items;
          const hasSubs = Array.isArray(subItems) && subItems.length > 0;

          if (!hasSubs) {
            const isActive = activeHref === item.url;
            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild tooltip={item.title} isActive={isActive}>
                  <Link href={item.url}>
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          }

          const groupHasActiveChild =
            activeHref != null &&
            subItems!.some((sub) => sub.url === activeHref);

          return (
            <Collapsible
              key={`${item.title}-${pathname}`}
              asChild
              defaultOpen={groupHasActiveChild}
              className="group/collapsible"
            >
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton
                    tooltip={item.title}
                    isActive={groupHasActiveChild}
                  >
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                    <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {subItems!.map((subItem) => {
                      const isActive = activeHref === subItem.url;
                      return (
                        <SidebarMenuSubItem key={`${subItem.title}-${subItem.url}`}>
                          <SidebarMenuSubButton asChild isActive={isActive}>
                            <Link href={subItem.url}>
                              <span>{subItem.title}</span>
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      );
                    })}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
