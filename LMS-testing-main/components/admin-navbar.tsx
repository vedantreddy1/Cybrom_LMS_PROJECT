'use client'
import type { Metadata } from "next";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CircleUserRound, LogOut, Monitor  } from "lucide-react";

export const metadata: Metadata = {
    title: "SaaS Dashboard",
    description: "Modern SaaS Dashboard with Navigation",
};

// Navbar Component
export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-12 md:h-12 items-center px-2 sm:px-4 lg:px-2 sm:gap-2">
                {/* Left side */}
                <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
                    <SidebarTrigger className="h-8 w-8 flex-shrink-0" />
                   
                </div>

                {/* Right side */}
                <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0 pr-3">
                        {/* <DropdownMenu>
                            <DropdownMenuTrigger>
                                <CircleUserRound  className="h-6 rounded-full w-6 text-gray-700" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="cursor-pointer"><CircleUserRound /> Profile</DropdownMenuItem>
                                <DropdownMenuItem className="cursor-pointer"><LogOut/> LogOut</DropdownMenuItem>
                                <DropdownMenuItem className="cursor-pointer"><Monitor/> Visit site</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu> */}
                </div>
            </div>
        </header>
    );
}
