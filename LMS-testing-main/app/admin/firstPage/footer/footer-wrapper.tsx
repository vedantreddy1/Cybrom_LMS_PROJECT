import FooterClient from "./footer-client";
import { apiUrl } from "@/lib/getBaseUrl";
import { safeFetchJson } from "@/lib/safeFetch";
import type { IFooter } from "@/models/footer";
import type { IProgram } from "@/models/Program";

export default async function FooterWrapper() {
  const fetchInit = {
    cache: "force-cache" as const,
    next: { revalidate: 3600 },
  };

  const programs = await safeFetchJson<IProgram[]>(
    apiUrl("/api/programs"),
    [],
    fetchInit
  );
  const footerData = await safeFetchJson<IFooter[]>(
    apiUrl("/api/footer"),
    [],
    fetchInit
  );
  const footer = footerData[0] ?? null;

  return <FooterClient programs={programs} footer={footer} />;
}