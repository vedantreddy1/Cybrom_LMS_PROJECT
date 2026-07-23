"use client";

import React, { useCallback, useEffect, useState } from "react";
import DevGuideDashboard, {
  type ContactEnquiry,
  type CourseDetail,
  type DashboardPayload,
  type RegisterEnquiry,
} from "@/components/admin/dashboard/DevGuideDashboard";

type Program = { _id?: string };

const fetchJson = async <T,>(url: string, fallback: T): Promise<T> => {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
};

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardPayload>({
    registrations: [],
    contacts: [],
    secondPageContacts: [],
    courseDetails: [],
    programsCount: 0,
    courseSchemasCount: 0,
  });
  const [loading, setLoading] = useState(true);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    const [
      programs,
      courseSchemas,
      courseDetails,
      registrations,
      contacts,
      secondPageContacts,
    ] = await Promise.all([
      fetchJson<Program[]>("/api/programs", []),
      fetchJson<unknown[]>("/api/courseschema", []),
      fetchJson<CourseDetail[]>("/api/coursedetails", []),
      fetchJson<{ data?: RegisterEnquiry[] }>(
        "/api/firstpage/registerform?limit=10000",
        {
          data: [],
        },
      ),
      fetchJson<{ data?: ContactEnquiry[] }>("/api/contact", { data: [] }),
      fetchJson<{ data?: ContactEnquiry[] }>(
        "/api/secondPage/contact?limit=10000",
        {
          data: [],
        },
      ),
    ]);

    setData({
      registrations: registrations.data || [],
      contacts: contacts.data || [],
      secondPageContacts: secondPageContacts.data || [],
      courseDetails: courseDetails || [],
      programsCount: programs.length,
      courseSchemasCount: courseSchemas.length,
    });
    setLoading(false);
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  return (
    <DevGuideDashboard
      data={data}
      loading={loading}
      onRefresh={loadDashboard}
    />
  );
}
