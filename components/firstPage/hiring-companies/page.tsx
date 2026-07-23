"use client";
import axios from "axios";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import CardUI from "@/app/admin/firstPage/hiring-companies/components/CardUI";
import { Skeleton } from "@/components/ui/skeleton";

type InDemandRole = {
  progressTitle: string;
  logo?: string;
  progress: number;
  bgcolor: string;
};

type PlacementPartner = {
  name: string;
  logo: string;
};

type AnnualSalary = {
  averageLPA: number;
  description: string;
  logo?: string;
  bgcolor: string;
};

type Company = {
  slug: string;
  title: string;
  title1: string;
  title2: string;
  description: string;
  placementpartnertitle: string;
  annualSalaries: AnnualSalary[];
  inDemandRoles: InDemandRole[];
  placementPartners: PlacementPartner[];
};

interface PageProps {
  slug: string;
}

const Page = ({ slug }: PageProps) => {
  const [company, setCompany] = useState<Company | null>(null);
  const [resolvedSlug, setResolvedSlug] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  useEffect(() => {
    let ignore = false;
    setLoading(true);

    const loadData = async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

        const [programRes, companyRes] = await Promise.all([
          fetch(`${baseUrl}/api/programs`).then((r) => r.json()),
          axios.get(`${api}/api/hiring-companies`),
        ]);

        if (ignore) return;

        const programsData = programRes || [];
        const companies: Company[] = companyRes.data?.data || [];

        let finalSlug: string | null = null;

        for (const program of programsData) {
          for (const sub of program.subprograms || []) {
            if (sub.slug === slug) {
              finalSlug = sub.slug;
              break;
            }
            for (const type of sub.types || []) {
              if (type.slug === slug) {
                finalSlug = sub.slug;
                break;
              }
            }
          }
          if (finalSlug) break;
          if (program.slug === slug) {
            finalSlug = program.slug;
            break;
          }
        }

        setResolvedSlug(finalSlug);

        const foundCompany = companies.find((c) => c.slug === finalSlug) || null;
        setCompany(foundCompany);
      } catch (err) {
        console.error("❌ Error:", err);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadData();
    return () => {
      ignore = true;
    };
  }, [slug, api]);

  return (
    <main className="p-4 sm:p-6 max-w-6xl mx-auto mt-12">

      {/* ✅ Top UI */}
      <CardUI slug={resolvedSlug || slug} />

      {/* ✅ Skeleton UI */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 animate-pulse">
          <div className="rounded-xl p-6 border bg-white min-h-[480px] space-y-5">
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex gap-4 items-center">
                <Skeleton className="h-16 w-16 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-2 w-full" />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl p-6 border bg-white min-h-[480px]">
            <Skeleton className="h-8 w-1/2 mx-auto mb-6" />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <Skeleton className="h-16 w-16 rounded-full" />
                  <Skeleton className="h-3 w-10" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ✅ Render Content */}
      {!loading && company && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">

          {/* Left */}
          <div className="bg-white relative rounded-xl shadow-md p-6 min-h-[480px] border">
            <Image src="/images/hiringimg.png" alt="" fill className="object-cover opacity-10" />
            <div className="relative z-10">
              <h2 className="text-xl font-bold text-orange-400">{company.title}</h2>
              <p className="text-black text-sm mb-4">{company.description}</p>

              <ul className="space-y-4">
                {company.inDemandRoles.map((role, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="w-16 h-16 flex items-center justify-center rounded-lg" style={{ background: role.bgcolor }}>
                      {role.logo && <Image src={role.logo} width={50} height={50} alt="" />}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{role.progressTitle}</h3>
                      <div className="w-full h-2 bg-gray-200 rounded-full">
                        <div className="h-full rounded-full" style={{ width: `${role.progress}%`, background: role.bgcolor }} />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right */}
          <div className="rounded-xl shadow-md p-6 bg-white min-h-[480px] border">
            <h2 className="text-xl font-bold mb-5 text-orange-400 text-center">
              {company.placementpartnertitle}
            </h2>

            <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-4">
  {company.placementPartners.map((partner, i) => (
    <div key={i} className="flex flex-col items-center">
      {partner.logo && (
        <Image src={partner.logo} width={70} height={70} alt={partner.name} />
      )}
      <p className="text-xs mt-1 text-center">{partner.name}</p>
    </div>
  ))}
</div>

          </div>

        </div>
      )}

    </main>
  );
};

export default Page;
