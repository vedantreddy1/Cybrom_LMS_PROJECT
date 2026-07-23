"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { IProgram } from "@/models/Program";
import { IFooter } from "@/models/footer";

export default function Footer() {
  const [programs, setPrograms] = useState<IProgram[]>([]);
  const [footer, setFooter] = useState<IFooter | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [programsRes, footerRes] = await Promise.all([
          fetch("/api/programs"),
          fetch("/api/footer"),
        ]);

        if (!programsRes.ok || !footerRes.ok) throw new Error("Invalid response");

        const programsData: IProgram[] = await programsRes.json();
        const footerData: IFooter[] = await footerRes.json();

        setPrograms(programsData);
        setFooter(footerData[0]);
      } catch (error) {
        console.error("❌ Failed to load footer:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 🦴 Skeleton Component
  const Skeleton = () => (
    <div className="animate-pulse space-y-8">
      {/* Logo & Info */}
      <div className="flex flex-col gap-4">
        <div className="h-10 w-32 bg-gray-700 rounded-md"></div>
        <div className="h-3 w-3/4 bg-gray-700 rounded-md"></div>
        <div className="h-3 w-2/3 bg-gray-700 rounded-md"></div>
        <div className="flex gap-3 mt-2">
          {Array(3)
            .fill(0)
            .map((_, i) => (
              <div key={i} className="h-6 w-6 bg-gray-700 rounded-full"></div>
            ))}
        </div>
      </div>

      {/* Programs Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
        {Array(8)
          .fill(0)
          .map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-3 w-3/4 bg-gray-700 rounded-md"></div>
              <div className="h-3 w-2/3 bg-gray-700 rounded-md"></div>
              <div className="h-3 w-1/2 bg-gray-700 rounded-md"></div>
            </div>
          ))}
      </div>

      {/* Bottom Links */}
      <div className="flex flex-wrap justify-center gap-4 mt-8">
        {Array(4)
          .fill(0)
          .map((_, i) => (
            <div key={i} className="h-3 w-16 bg-gray-700 rounded-md"></div>
          ))}
      </div>
    </div>
  );

  // 🧱 Main Render
  return (
    <footer className="bg-[#0a1432] text-gray-200 py-12 px-6">
      <div className="max-w-full mx-auto space-y-12">
        {loading ? (
          <Skeleton />
        ) : (
          <>
            {/* Top Left Section */}
            <div className="md:w-1/3 space-y-6 mx-auto md:mx-0">
              {/* Logo */}
              <div className="flex justify-left md:justify-start">
                {footer?.companyLogo?.logo ? (
                  <Image
                    src={footer.companyLogo.logo}
                    alt={footer.companyName}
                    width={140}
                    height={60}
                    loading="lazy"
                    className="rounded-md border border-gray-700"
                  />
                ) : (
                  <div className="text-gray-400">No Logo</div>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-300">{footer?.companyDescription}</p>

              {/* Social Icons */}
              <div className="flex justify-left md:justify-start gap-4">
                {footer?.socialIcons?.map(
                  (icon) =>
                    icon.iconUrl && (
                      <Link
                        key={icon.url}
                        href={icon.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Image
                          loading="lazy"
                          src={icon.iconUrl}
                          alt="Social Icon"
                          width={24}
                          height={24}
                          className="hover:opacity-80"
                        />
                      </Link>
                    )
                )}
              </div>

              {/* Contact Info */}
              {footer?.contactInfo && (
                <div className="text-left space-y-1 text-sm text-gray-400">
                  {footer.contactInfo.email && (
                    <p>Email: {footer.contactInfo.email}</p>
                  )}
                  {footer.contactInfo.phone && (
                    <p>Phone: {footer.contactInfo.phone}</p>
                  )}
                  {footer.contactInfo.address && (
                    <p>Address: {footer.contactInfo.address}</p>
                  )}
                </div>
              )}
            </div>

            {/* Programs */}
            <div className="w-full mt-12">
              <div className="hidden md:block border-t border-gray-700 my-6"></div>
              <div className="space-y-6">
                {Array.from({ length: Math.ceil(programs.length / 4) }, (_, rowIndex) => {
                  const start = rowIndex * 4;
                  const rowItems = programs.slice(start, start + 4);

                  return (
                    <div key={rowIndex}>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-sm text-gray-300 justify-items-center md:justify-items-start">
                        {rowItems.map((program) => (
                          <div key={program.slug} className="space-y-2 w-full md:w-auto">
                            <p className="font-bold text-left">{program.title}</p>
                            {program.subprograms && (
                              <ul className="space-y-4 text-left">
                                {program.subprograms.map((sub) => (
                                  <li key={sub.slug}>
                                    <Link
                                      href={`/${program.slug}/${sub.slug}`}
                                      className="hover:text-orange-300 transition font-semibold"
                                    >
                                      {sub.title}
                                    </Link>
                                    {sub.types?.length > 0 && (
                                      <ul className="space-y-1 mt-2 text-left">
                                        {sub.types.map((type, index) => (
                                          <li key={index}>
                                            <Link
                                              href={`/${program.slug}/${sub.slug}/${type.urlslug}`}
                                              className="hover:text-orange-200 transition text-sm"
                                            >
                                              {type.title}
                                            </Link>
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                      <div className="hidden md:block border-t border-gray-700 my-6"></div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Section */}
            <div className="flex flex-col items-center gap-2 text-sm text-gray-400 mt-4">
              <div className="flex flex-wrap justify-center gap-4">
                {footer?.policies?.map((link) => (
                  <Link
                    key={link.url}
                    href={link.url}
                    className="hover:text-orange-400 transition"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="text-center mt-2">
                &copy; {new Date().getFullYear()} {footer?.companyName}.{" "}
                {footer?.copyright}
              </div>
            </div>
          </>
        )}
      </div>
    </footer>
  );
}
