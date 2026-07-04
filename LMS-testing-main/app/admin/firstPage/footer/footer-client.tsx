"use client";

import Image from "next/image";
import Link from "next/link";
import { IProgram } from "@/models/Program";
import { IFooter } from "@/models/footer";

export default function FooterClient({
    programs,
    footer,
}: {
    programs: IProgram[];
    footer: IFooter | null;
}) {
    if (!footer) {
        return (
            <div className="text-center text-gray-400 py-6">
                Failed to load footer.
            </div>
        );
    }

    return (
        <footer className="bg-[#0a1432] text-gray-200 py-12 px-6">
            <div className="max-w-full mx-auto space-y-12">

                {/* LEFT SECTION */}
                <div className="md:w-1/3 space-y-6 mx-auto md:mx-0">

                    {/* Company Logo */}
                    {footer.companyLogo?.logo && (
                        <Image
                            src={footer.companyLogo.logo}
                            alt={footer.companyName}
                            width={140}
                            height={60}
                            className="rounded-md border border-gray-700"
                            loading="lazy"
                        />
                    )}

                    <p className="text-gray-300">{footer.companyDescription}</p>

                    {/* Social Icons */}
                    <div className="flex gap-4">
                        {footer.socialIcons?.map((icon, index) => {
                            const hasValidIcon =
                                typeof icon.iconUrl === "string" &&
                                icon.iconUrl.trim() !== "" &&
                                (icon.iconUrl.startsWith("http://") ||
                                    icon.iconUrl.startsWith("https://") ||
                                    icon.iconUrl.startsWith("/"));

                            if (!hasValidIcon) return null;

                            return (
                                <Link key={index} href={icon.url || "#"} target="_blank">
                                    <Image
                                        src={icon.iconUrl ?? "/images/default.svg"}
                                        alt="Social Icon"
                                        width={24}
                                        height={24}
                                        className="opacity-80 hover:opacity-100 transition"
                                        loading="lazy"
                                    />
                                </Link>
                            );
                        })}
                    </div>

                    {/* Contact Info */}
                    <div className="text-gray-400 text-sm space-y-1">
                        {footer.contactInfo?.email && (
                            <p>Email: {footer.contactInfo.email}</p>
                        )}
                        {footer.contactInfo?.phone && (
                            <p>Phone: {footer.contactInfo.phone}</p>
                        )}
                        {footer.contactInfo?.address && (
                            <p>Address: {footer.contactInfo.address}</p>
                        )}
                    </div>
                </div>

                {/* PROGRAMS (MULTI-COLUMN LIKE OLD UI) */}
                <div className="w-full pt-10 border-t border-gray-700">
                    <div
                        className="
                            grid 
                            grid-cols-1 
                            sm:grid-cols-2 
                            md:grid-cols-3 
                            lg:grid-cols-4 
                            gap-10
                        "
                    >
                        {programs.map((program) => (
                            <div key={program.slug} className="space-y-3">
                                <p className="font-bold">{program.title}</p>

                                <ul className="space-y-2">
                                    {program.subprograms?.map((sub) => (
                                        <li key={sub.slug}>
                                            <Link
                                                href={`/${program.slug}/${sub.slug}`}
                                                className="hover:text-orange-300 font-semibold"
                                            >
                                                {sub.title}
                                            </Link>

                                            {/* Types */}
                                            {sub.types?.length > 0 && (
                                                <ul className="space-y-1 ml-2 mt-1">
                                                    {sub.types.map((t, i) => (
                                                        <li key={i}>
                                                            <Link
                                                                href={`/${program.slug}/${sub.slug}/${t.urlslug}`}
                                                                className="hover:text-orange-200 text-sm"
                                                            >
                                                                {t.title}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* BOTTOM */}
                <div className="flex flex-col items-center text-gray-400 text-sm">
                    <div className="flex gap-4">
                        {footer.policies?.map((p, index) => (
                            <Link key={index} href={p.url} className="hover:text-orange-400">
                                {p.label}
                            </Link>
                        ))}
                    </div>

                    <p className="mt-2">
                        © {new Date().getFullYear()} {footer.companyName}. All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
