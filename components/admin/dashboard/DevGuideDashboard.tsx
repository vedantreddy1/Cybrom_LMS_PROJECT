"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Bell,
  BookOpen,
  ChevronDown,
  Layers,
  Menu,
  RefreshCcw,
  TrendingUp,
  Users,
  UserPlus,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const DAY_MS = 86400000;

/** Admin list pages for enquiry sources */
export const ADMIN_ENQUIRY_LINKS = {
  registrations: "/admin/firstPage/registeration/registrationform",
  contactForm: "/admin/contact",
  courseEnquiries: "/admin/secondPage/connect-with-us/contacts",
  courseOverviews: "/admin/firstPage/course-overviews",
  programs: "/admin/programs",
  courseSchemas: "/admin/course-over-view/ui",
} as const;

function ViewAllLinkRow({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-end gap-x-2 gap-y-1 text-xs font-medium",
        className
      )}
    >
      <Link
        href={ADMIN_ENQUIRY_LINKS.registrations}
        className="text-violet-600 hover:underline"
      >
        Registrations
      </Link>
      <span className="text-slate-300" aria-hidden>
        ·
      </span>
      <Link href={ADMIN_ENQUIRY_LINKS.contactForm} className="text-violet-600 hover:underline">
        Contact form
      </Link>
      <span className="text-slate-300" aria-hidden>
        ·
      </span>
      <Link href={ADMIN_ENQUIRY_LINKS.courseEnquiries} className="text-violet-600 hover:underline">
        Course page
      </Link>
    </div>
  );
}

export type RegisterEnquiry = {
  _id?: string;
  name?: string;
  email?: string;
  contact?: string | number;
  branch?: string;
  courseInterest?: string;
  message?: string;
  createdAt?: string;
};

export type ContactEnquiry = {
  _id?: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  email?: string;
  phone?: string;
  contact?: string | number;
  course?: string;
  message?: string;
  createdAt?: string;
};

export type CourseDetail = {
  _id?: string;
  type?: string;
  program?: { title?: string; slug?: string } | string;
  courses?: { title?: string; mainHeading?: string }[];
};

export type DashboardPayload = {
  registrations: RegisterEnquiry[];
  contacts: ContactEnquiry[];
  secondPageContacts: ContactEnquiry[];
  courseDetails: CourseDetail[];
  programsCount: number;
  courseSchemasCount: number;
};

type RangeKey = "thisMonth" | "last30" | "last7" | "all";

function parseDate(value?: string): number {
  if (!value) return 0;
  const t = new Date(value).getTime();
  return Number.isNaN(t) ? 0 : t;
}

function relativeTime(value?: string): string {
  const t = parseDate(value);
  if (!t) return "—";
  const diff = Date.now() - t;
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

function initials(name: string) {
  const p = name.trim().split(/\s+/).filter(Boolean);
  if (!p.length) return "?";
  if (p.length === 1) return p[0].slice(0, 2).toUpperCase();
  return (p[0][0] + p[1][0]).toUpperCase();
}

function rangeBounds(key: RangeKey): { start: number; end: number } {
  const end = Date.now();
  const d = new Date();
  if (key === "all") return { start: 0, end };
  if (key === "last7") return { start: end - 7 * DAY_MS, end };
  if (key === "last30") return { start: end - 30 * DAY_MS, end };
  const start = new Date(d.getFullYear(), d.getMonth(), 1).getTime();
  return { start, end };
}

function prevRangeBounds(key: RangeKey): { start: number; end: number } {
  const { start, end } = rangeBounds(key);
  if (key === "all") return { start: 0, end: 0 };
  const len = end - start;
  return { start: start - len, end: start };
}

function inRange(t: number, start: number, end: number) {
  if (!start) return true;
  return t >= start && t <= end;
}

type Lead = {
  id?: string;
  name: string;
  email?: string;
  phone?: string | number;
  course?: string;
  source: string;
  createdAt?: string;
  ts: number;
};

function buildLeads(p: DashboardPayload): Lead[] {
  const out: Lead[] = [];
  for (const r of p.registrations) {
    out.push({
      id: r._id,
      name: r.name || "Lead",
      email: r.email,
      phone: r.contact,
      course: r.courseInterest || r.branch,
      source: "Website",
      createdAt: r.createdAt,
      ts: parseDate(r.createdAt),
    });
  }
  for (const c of p.contacts) {
    const name = `${c.firstName || ""} ${c.lastName || ""}`.trim() || "Contact";
    out.push({
      id: c._id,
      name,
      email: c.email,
      phone: c.phone,
      course: "General",
      source: "Contact form",
      createdAt: c.createdAt,
      ts: parseDate(c.createdAt),
    });
  }
  for (const s of p.secondPageContacts) {
    out.push({
      id: s._id,
      name: s.name || "Course enquiry",
      email: s.email,
      phone: s.contact,
      course: s.course,
      source: "Course page",
      createdAt: s.createdAt,
      ts: parseDate(s.createdAt),
    });
  }
  return out.sort((a, b) => b.ts - a.ts);
}

function Sparkline({ values, className }: { values: number[]; className?: string }) {
  const w = 120;
  const h = 36;
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const span = max - min || 1;
  const pts = values.map((v, i) => {
    const x =
      values.length <= 1 ? w / 2 : (i / (values.length - 1)) * (w - 4) + 2;
    const y = h - 2 - ((v - min) / span) * (h - 8);
    return `${x},${y}`;
  });
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={cn("w-full max-w-[140px]", className)}
      preserveAspectRatio="none"
    >
      <polyline
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts.join(" ")}
        className="stroke-violet-500"
      />
    </svg>
  );
}

function pctChange(current: number, prev: number): { text: string; up: boolean } {
  if (prev <= 0 && current <= 0) return { text: "0%", up: true };
  if (prev <= 0) return { text: "+100%", up: true };
  const raw = ((current - prev) / prev) * 100;
  const up = raw >= 0;
  const abs = Math.abs(raw).toFixed(1);
  return { text: `${up ? "+" : "−"}${abs}%`, up };
}

/** Uniform-width buckets over [windowStart, windowEnd] (inclusive end). */
function timeBuckets(
  leads: Lead[],
  windowStart: number,
  windowEnd: number,
  bucketCount: number
): number[] {
  const arr = Array.from({ length: Math.max(1, bucketCount) }, () => 0);
  if (bucketCount <= 0) return arr;
  const span = windowEnd - windowStart;
  if (span <= 0) return arr;
  const bucketMs = span / bucketCount;
  for (const l of leads) {
    if (!l.ts || l.ts < windowStart || l.ts > windowEnd) continue;
    const idx = Math.min(bucketCount - 1, Math.floor((l.ts - windowStart) / bucketMs));
    arr[idx] += 1;
  }
  return arr;
}

/** Last `bucketCount` contiguous buckets of width `DAY_MS` ending at `rangeEnd`. */
function trailingDayBuckets(
  leads: Lead[],
  rangeEnd: number,
  bucketCount: number
): number[] {
  const start = rangeEnd - bucketCount * DAY_MS;
  return timeBuckets(leads, start, rangeEnd, bucketCount);
}

/** One label per bucket (start of bucket), for tooltips. */
function makeBucketLabels(
  windowStart: number,
  windowEnd: number,
  bucketCount: number
): string[] {
  const span = windowEnd - windowStart;
  if (span <= 0 || bucketCount <= 0) return [];
  const bucketMs = span / bucketCount;
  return Array.from({ length: bucketCount }, (_, i) => {
    const t = windowStart + i * bucketMs;
    return new Date(t).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });
  });
}

function trendChartConfig(
  range: RangeKey,
  rangeStart: number,
  rangeEnd: number,
  prevWindow: { start: number; end: number },
  leads: Lead[]
): {
  curStart: number;
  curEnd: number;
  prevStart: number;
  prevEnd: number;
  bucketCount: number;
} {
  if (range === "all") {
    const withTs = leads.filter((l) => l.ts > 0);
    if (withTs.length === 0) {
      return {
        curStart: rangeEnd - 56 * DAY_MS,
        curEnd: rangeEnd,
        prevStart: rangeEnd - 112 * DAY_MS,
        prevEnd: rangeEnd - 56 * DAY_MS - 1,
        bucketCount: 28,
      };
    }
    const minT = Math.min(...withTs.map((l) => l.ts));
    const maxT = Math.max(...withTs.map((l) => l.ts), rangeEnd);
    const span = Math.max(maxT - minT, DAY_MS);
    const bucketCount = Math.min(40, Math.max(14, Math.ceil(span / (5 * DAY_MS))));
    return {
      curStart: minT,
      curEnd: maxT,
      prevStart: minT - span,
      prevEnd: minT - 1,
      bucketCount,
    };
  }

  if (range === "last7") {
    return {
      curStart: rangeStart,
      curEnd: rangeEnd,
      prevStart: prevWindow.start,
      prevEnd: prevWindow.end,
      bucketCount: 7,
    };
  }

  if (range === "last30") {
    return {
      curStart: rangeStart,
      curEnd: rangeEnd,
      prevStart: prevWindow.start,
      prevEnd: prevWindow.end,
      bucketCount: 30,
    };
  }

  const daysInRange = Math.max(1, Math.ceil((rangeEnd - rangeStart) / DAY_MS));
  const bucketCount = Math.min(31, Math.max(7, daysInRange));
  return {
    curStart: rangeStart,
    curEnd: rangeEnd,
    prevStart: prevWindow.start,
    prevEnd: prevWindow.end,
    bucketCount,
  };
}

function AreaChartSvg({
  data,
  labels,
}: {
  data: number[];
  labels?: string[];
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<{ idx: number; px: number } | null>(null);

  const w = 520;
  const h = 132;
  const pad = 6;

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!data.length || !wrapRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const idx = Math.min(data.length - 1, Math.max(0, Math.floor(ratio * data.length)));
      const px = e.clientX - rect.left;
      setTip({ idx, px });
    },
    [data]
  );

  const onLeave = useCallback(() => setTip(null), []);

  if (!data.length) {
    return (
      <div className="flex h-36 items-center justify-center rounded-lg bg-slate-50 text-xs text-slate-500">
        No data in this range
      </div>
    );
  }

  const max = Math.max(...data, 1);
  const step = data.length > 1 ? (w - pad * 2) / (data.length - 1) : 0;
  const points = data.map((v, i) => {
    const x = data.length > 1 ? pad + i * step : w / 2;
    const y = pad + (1 - v / max) * (h - pad * 2);
    return { x, y };
  });
  const line = points.map((p) => `${p.x},${p.y}`).join(" ");
  const area =
    points.length === 1
      ? `M ${points[0].x - 1},${h - pad} L ${points[0].x - 1},${points[0].y} L ${points[0].x + 1},${points[0].y} L ${points[0].x + 1},${h - pad} Z`
      : `M ${points[0].x},${h - pad} L ${points.map((p) => `${p.x},${p.y}`).join(" L ")} L ${points[points.length - 1].x},${h - pad} Z`;

  const hi = tip?.idx ?? null;
  const cx = hi !== null ? points[hi]?.x ?? 0 : 0;

  return (
    <div
      ref={wrapRef}
      className="relative cursor-crosshair"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <svg viewBox={`0 0 ${w} ${h}`} className="h-36 w-full touch-none">
        <defs>
          <linearGradient id="areaFillDash" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#areaFillDash)" />
        <polyline
          fill="none"
          points={line}
          stroke="#7c3aed"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {hi !== null && (
          <line
            x1={cx}
            y1={pad}
            x2={cx}
            y2={h - pad}
            stroke="#94a3b8"
            strokeWidth="1"
            strokeDasharray="4 3"
            pointerEvents="none"
          />
        )}
        {hi !== null && points[hi] && (
          <circle
            cx={points[hi].x}
            cy={points[hi].y}
            r={5}
            fill="#fff"
            stroke="#7c3aed"
            strokeWidth="2"
            pointerEvents="none"
          />
        )}
      </svg>
      {tip !== null && (
        <div
          className="pointer-events-none absolute z-30 min-w-[7rem] rounded-md border border-slate-200 bg-white px-2 py-1.5 text-[11px] shadow-md"
          style={{
            left: Math.min(
              Math.max(tip.px, 36),
              (wrapRef.current?.offsetWidth ?? 200) - 36
            ),
            top: 4,
            transform: "translateX(-50%)",
          }}
        >
          <p className="font-medium text-slate-500">
            {labels?.[tip.idx] ?? `Bucket ${tip.idx + 1}`}
          </p>
          <p className="font-semibold text-slate-900">{data[tip.idx]} enquiries</p>
        </div>
      )}
    </div>
  );
}

function statusFor(lead: Lead): { label: string; className: string } {
  if (lead.source === "Website") return { label: "New", className: "bg-violet-100 text-violet-700" };
  if (lead.source === "Contact form") return { label: "In Process", className: "bg-sky-100 text-sky-700" };
  return { label: "Follow Up", className: "bg-amber-100 text-amber-800" };
}

function programLabel(program: CourseDetail["program"]): string {
  if (!program) return "—";
  if (typeof program === "string") return program;
  return program.title || program.slug || "—";
}

export default function DevGuideDashboard({
  data,
  loading,
  onRefresh,
}: {
  data: DashboardPayload;
  loading: boolean;
  onRefresh: () => void;
}) {
  const { data: session } = useSession();
  const [range, setRange] = useState<RangeKey>("thisMonth");

  const leads = useMemo(() => buildLeads(data), [data]);
  const { start, end } = rangeBounds(range);
  const prev = prevRangeBounds(range);

  const filtered = useMemo(
    () => leads.filter((l) => inRange(l.ts, start, end)),
    [leads, start, end]
  );
  const filteredPrev = useMemo(
    () => leads.filter((l) => inRange(l.ts, prev.start, prev.end)),
    [leads, prev.start, prev.end]
  );

  const totalEnquiries = filtered.length;
  const totalPrev = filteredPrev.length;
  const newLeads = filtered.filter((l) => {
    const weekAgo = end - 7 * DAY_MS;
    return l.ts >= weekAgo;
  }).length;
  const newPrev = filteredPrev.filter((l) => {
    const weekAgo = prev.end - 7 * DAY_MS;
    return l.ts >= weekAgo && l.ts <= prev.end;
  }).length;

  const registrationsInRange = data.registrations.filter((r) =>
    inRange(parseDate(r.createdAt), start, end)
  ).length;
  const registrationsPrev = data.registrations.filter((r) =>
    inRange(parseDate(r.createdAt), prev.start, prev.end)
  ).length;

  const activePipeline =
    data.contacts.filter((c) => inRange(parseDate(c.createdAt), start, end)).length +
    data.secondPageContacts.filter((c) => inRange(parseDate(c.createdAt), start, end)).length;
  const activePrev =
    data.contacts.filter((c) => inRange(parseDate(c.createdAt), prev.start, prev.end)).length +
    data.secondPageContacts.filter((c) => inRange(parseDate(c.createdAt), prev.start, prev.end)).length;

  const totalCatalogCourses = useMemo(
    () =>
      data.courseDetails.reduce((n, d) => n + (d.courses?.length ?? 0), 0),
    [data.courseDetails]
  );

  const kpi: {
    title: string;
    value: number;
    change: { text: string; up: boolean };
    icon: typeof Users;
    iconBg: string;
    spark?: number[];
  }[] = [
    {
      title: "Total Enquiries",
      value: totalEnquiries,
      change: pctChange(totalEnquiries, totalPrev),
      icon: Users,
      iconBg: "bg-violet-100 text-violet-600",
      spark: trailingDayBuckets(leads, end, 7),
    },
    {
      title: "New Enquiries",
      value: newLeads,
      change: pctChange(newLeads, newPrev),
      icon: UserPlus,
      iconBg: "bg-emerald-100 text-emerald-600",
      spark: trailingDayBuckets(leads, end, 7),
    },
    {
      title: "Registration Leads",
      value: registrationsInRange,
      change: pctChange(registrationsInRange, registrationsPrev),
      icon: GraduationCap,
      iconBg: "bg-orange-100 text-orange-600",
      spark: trailingDayBuckets(leads.filter((l) => l.source === "Website"), end, 7),
    },
    {
      title: "Contact Pipeline",
      value: activePipeline,
      change: pctChange(activePipeline, activePrev),
      icon: BookOpen,
      iconBg: "bg-violet-100 text-violet-600",
      spark: trailingDayBuckets(leads.filter((l) => l.source !== "Website"), end, 7),
    },
    {
      title: "Total courses (catalog)",
      value: totalCatalogCourses,
      change: { text: "CMS", up: true },
      icon: Layers,
      iconBg: "bg-indigo-100 text-indigo-600",
    },
  ];

  const { areaSeries, trendCfg } = useMemo(() => {
    const cfg = trendChartConfig(range, start, end, prev, leads);
    return {
      areaSeries: timeBuckets(leads, cfg.curStart, cfg.curEnd, cfg.bucketCount),
      trendCfg: cfg,
    };
  }, [range, start, end, prev.start, prev.end, leads]);

  const trendBucketLabels = useMemo(
    () =>
      makeBucketLabels(trendCfg.curStart, trendCfg.curEnd, trendCfg.bucketCount),
    [trendCfg.curStart, trendCfg.curEnd, trendCfg.bucketCount]
  );

  const courseOverviewByType = useMemo(
    () =>
      data.courseDetails.map((d) => ({
        type: d.type?.trim() || "Untitled type",
        courses: d.courses?.length ?? 0,
        program: programLabel(d.program),
      })),
    [data.courseDetails]
  );

  const donutTotal = totalEnquiries || 1;
  const seg = [
    {
      label: "Website (registrations)",
      value: filtered.filter((l) => l.source === "Website").length,
      color: "#7c3aed",
    },
    {
      label: "Contact form",
      value: filtered.filter((l) => l.source === "Contact form").length,
      color: "#0ea5e9",
    },
    {
      label: "Course page",
      value: filtered.filter((l) => l.source === "Course page").length,
      color: "#10b981",
    },
  ];
  let acc = 0;
  const gradient = seg
    .map((s) => {
      const p = Math.round((s.value / donutTotal) * 100);
      const start = acc;
      acc += p;
      return `${s.color} ${start}% ${acc}%`;
    })
    .join(", ");

  /** Every catalog course title + any name seen on leads; full list for the selected range. */
  const courseWiseRows = useMemo(() => {
    type Row = {
      course: string;
      websiteRegs: number;
      coursePage: number;
      total: number;
    };
    const map = new Map<string, { websiteRegs: number; coursePage: number }>();

    const touch = (key: string) => {
      const k = key.trim() || "General";
      if (!map.has(k)) map.set(k, { websiteRegs: 0, coursePage: 0 });
      return map.get(k)!;
    };

    for (const d of data.courseDetails) {
      for (const c of d.courses || []) {
        const label = (c.title || c.mainHeading || "").trim();
        if (label) touch(label);
      }
    }

    for (const r of data.registrations) {
      if (!inRange(parseDate(r.createdAt), start, end)) continue;
      const cur = touch(r.courseInterest || r.branch || "General");
      cur.websiteRegs += 1;
    }
    for (const s of data.secondPageContacts) {
      if (!inRange(parseDate(s.createdAt), start, end)) continue;
      const cur = touch(s.course || "General");
      cur.coursePage += 1;
    }

    const rows: Row[] = [...map.entries()].map(([course, v]) => ({
      course,
      websiteRegs: v.websiteRegs,
      coursePage: v.coursePage,
      total: v.websiteRegs + v.coursePage,
    }));

    rows.sort((a, b) => b.total - a.total || a.course.localeCompare(b.course, "en-IN"));

    return rows;
  }, [data.registrations, data.secondPageContacts, data.courseDetails, start, end]);

  const courseEnquiryGrandTotal = useMemo(
    () => courseWiseRows.reduce((s, r) => s + r.total, 0),
    [courseWiseRows]
  );

  const displayName =
    (session?.user?.name as string | undefined)?.split(" ")[0] || "Admin";

  return (
    <div
      className={cn(
        "relative min-h-[calc(100vh-4rem)] bg-[#f4f6fb] pb-4 pt-2 transition-opacity",
        loading && "pointer-events-none opacity-60"
      )}
    >
      {loading && (
        <div
          className="absolute inset-x-0 top-0 z-10 flex justify-center pt-2"
          aria-live="polite"
        >
          <span className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-violet-700 shadow-md">
            Loading latest data…
          </span>
        </div>
      )}
      <div className="mx-auto max-w-[1400px] px-3 lg:px-4">
        {/* Top bar */}
        <div className="mb-3 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <Button
              variant="outline"
              size="icon"
              className="mt-0.5 shrink-0 rounded-xl border-slate-200 bg-white lg:hidden"
              type="button"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-slate-900 md:text-2xl">
                Welcome back, {displayName}{" "}
                <span className="inline-block" aria-hidden>
                  👋
                </span>
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                Here&apos;s what&apos;s happening at your institute today.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl border-slate-200 bg-white"
              onClick={onRefresh}
              disabled={loading}
            >
              <RefreshCcw className={cn("h-4 w-4", loading && "animate-spin")} />
              Refresh
            </Button>
            <Select value={range} onValueChange={(v) => setRange(v as RangeKey)}>
              <SelectTrigger className="h-10 min-w-[140px] rounded-xl border-slate-200 bg-white">
                <SelectValue placeholder="Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="thisMonth">This month</SelectItem>
                <SelectItem value="last30">Last 30 days</SelectItem>
                <SelectItem value="last7">Last 7 days</SelectItem>
                <SelectItem value="all">All time</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="icon"
              className="relative rounded-xl border-slate-200 bg-white"
              type="button"
            >
              <Bell className="h-5 w-5 text-slate-600" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">
                {Math.min(99, totalEnquiries || 0)}
              </span>
            </Button>
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
              <Avatar className="h-9 w-9 border border-slate-100">
                <AvatarFallback className="bg-violet-600 text-sm font-semibold text-white">
                  {initials(displayName)}
                </AvatarFallback>
              </Avatar>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-slate-900">{displayName}</p>
                <p className="text-xs text-slate-500">Administrator</p>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </div>
          </div>
        </div>

        {/* KPI row */}
        <div className="mb-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-5">
          {kpi.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-slate-500">{item.title}</p>
                  <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                    {item.value.toLocaleString("en-IN")}
                  </p>
                  <p className="mt-1 flex flex-wrap items-center gap-1 text-xs">
                    <span
                      className={cn(
                        "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold",
                        item.change.text === "CMS"
                          ? "bg-slate-100 text-slate-600"
                          : item.change.up
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                      )}
                    >
                      {item.change.text !== "CMS" && (
                        <TrendingUp className={cn("h-3 w-3", !item.change.up && "rotate-180")} />
                      )}
                      {item.change.text}
                    </span>
                    <span className="text-xs text-slate-400">
                      {item.change.text === "CMS" ? "Course details" : "vs last period"}
                    </span>
                  </p>
                </div>
                <div className={cn("rounded-xl p-2", item.iconBg)}>
                  <item.icon className="h-5 w-5" />
                </div>
              </div>
              {item.spark && item.spark.length > 0 && (
                <div className="mt-2 border-t border-slate-100 pt-2">
                  <Sparkline values={item.spark} />
                </div>
              )}
              {item.change.text === "CMS" && (
                <div className="mt-2 border-t border-slate-100 pt-2">
                  <p className="text-[11px] leading-snug text-slate-400">
                    Count of course titles saved under Course details (all program types).
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mb-3 grid gap-2 lg:grid-cols-12">
          {/* Enquiries overview */}
          <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm lg:col-span-5">
            <div className="mb-2 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-slate-900">Enquiries overview</h2>
                <p className="text-[11px] text-slate-500">
                  Enquiry volume in the selected range only — hover the chart for counts.
                </p>
                <ViewAllLinkRow className="mt-1 justify-start" />
              </div>
              <Badge variant="outline" className="w-fit shrink-0 rounded-lg border-violet-200 bg-violet-50 text-violet-700">
                Live
              </Badge>
            </div>
            <AreaChartSvg data={areaSeries} labels={trendBucketLabels} />
            <p className="mt-1 text-[10px] text-slate-400">Hover chart for date &amp; count.</p>
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-2 text-center sm:grid-cols-3 lg:grid-cols-6">
              {[
                ["Total", totalEnquiries],
                ["New (7d)", newLeads],
                ["In process", filtered.filter((l) => l.source === "Contact form").length],
                ["Registrations", registrationsInRange],
                ["Course leads", filtered.filter((l) => l.source === "Course page").length],
                ["Courses (catalog)", totalCatalogCourses],
              ].map(([label, val]) => (
                <div key={String(label)}>
                  <p className="text-xs font-medium text-slate-500">{label}</p>
                  <p className="mt-0.5 text-base font-semibold text-slate-900">{val as number}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Donut */}
          <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm lg:col-span-4">
            <div className="mb-2 flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between">
              <h2 className="text-base font-semibold text-slate-900">Enquiries Source</h2>
              <ViewAllLinkRow className="justify-start sm:justify-end" />
            </div>
            <div className="flex flex-col items-center gap-2 sm:flex-row sm:items-center sm:justify-center">
              <div
                className="grid h-32 w-32 shrink-0 place-items-center rounded-full shadow-inner"
                style={{
                  background: `conic-gradient(${gradient})`,
                }}
              >
                <div className="grid h-24 w-24 place-items-center rounded-full bg-white text-center shadow-sm">
                  <div>
                    <p className="text-xl font-bold text-slate-900">{totalEnquiries}</p>
                    <p className="text-xs text-slate-500">Total</p>
                  </div>
                </div>
              </div>
              <ul className="min-w-0 flex-1 space-y-2 text-sm">
                {seg.map((s) => (
                  <li key={s.label} className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: s.color }}
                      />
                      <span className="truncate text-slate-600">{s.label}</span>
                    </span>
                    <span className="shrink-0 font-semibold text-slate-900">
                      {Math.round((s.value / donutTotal) * 100)}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Recent */}
          <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm lg:col-span-3">
            <div className="mb-2 flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-slate-900">Recent Enquiries</h2>
                <Button variant="link" className="h-auto shrink-0 p-0 text-violet-600" asChild>
                  <Link href={ADMIN_ENQUIRY_LINKS.registrations}>View all</Link>
                </Button>
              </div>
              <ViewAllLinkRow className="justify-start" />
            </div>
            <ul className="space-y-2">
              {(filtered.length ? filtered : leads.slice(0, 30))
                .slice(0, 5)
                .map((lead, i) => {
                const st = statusFor(lead);
                return (
                  <li
                    key={`${lead.id}-${i}`}
                    className="flex items-center gap-2 rounded-lg border border-slate-50 bg-slate-50/60 p-2"
                  >
                    <Avatar className="h-8 w-8 border border-white shadow-sm">
                      <AvatarFallback className="bg-violet-100 text-xs font-semibold text-violet-700">
                        {initials(lead.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-slate-900">{lead.name}</p>
                      <p className="truncate text-xs text-slate-500">{lead.course || "—"}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold", st.className)}>
                        {st.label}
                      </span>
                      <span className="text-[10px] text-slate-400">{relativeTime(lead.createdAt)}</span>
                    </div>
                  </li>
                );
              })}
              {!leads.length && (
                <li className="py-8 text-center text-sm text-slate-500">No enquiries yet</li>
              )}
            </ul>
          </div>
        </div>

        <div className="grid gap-2 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm lg:col-span-8">
            <div className="mb-2 flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-slate-900">Course-wise enquiries</h2>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  <span className="font-medium text-slate-700">{totalCatalogCourses}</span> courses
                  in catalogue ·{" "}
                  <span className="font-medium text-slate-700">{courseWiseRows.length}</span> rows ·{" "}
                  <span className="font-medium text-slate-700">{courseEnquiryGrandTotal}</span>{" "}
                  course-tagged leads in range
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="rounded-lg text-slate-600">
                  Full list (scroll)
                </Badge>
                <Button variant="link" className="h-auto p-0 text-violet-600" asChild>
                  <Link href={ADMIN_ENQUIRY_LINKS.courseOverviews}>Manage courses</Link>
                </Button>
              </div>
            </div>
            <div className="max-h-[min(70vh,560px)] overflow-auto rounded-xl border border-slate-100">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="sticky top-0 z-[1] bg-white shadow-[0_1px_0_0_rgb(241_245_249)]">
                  <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-3 py-3 pr-4">Course</th>
                    <th className="px-3 py-3 pr-4">Website registrations</th>
                    <th className="px-3 py-3 pr-4">Course page</th>
                    <th className="px-3 py-3 pr-4">Total</th>
                    <th className="px-3 py-3">Share</th>
                  </tr>
                </thead>
                <tbody>
                  {courseWiseRows.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-3 py-10 text-center text-slate-500">
                        No courses in catalogue and no course-tagged leads for this range. Add
                        courses under Course details or pick another date range.
                      </td>
                    </tr>
                  ) : (
                    courseWiseRows.map((row) => {
                      const sharePct =
                        courseEnquiryGrandTotal > 0
                          ? Math.round((row.total / courseEnquiryGrandTotal) * 100)
                          : 0;
                      return (
                        <tr key={row.course} className="border-b border-slate-50 last:border-0">
                          <td className="px-3 py-2.5 pr-4">
                            <div className="flex items-center gap-2">
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                                <BookOpen className="h-4 w-4" />
                              </span>
                              <span className="font-medium text-slate-900">{row.course}</span>
                            </div>
                          </td>
                          <td className="px-3 py-2.5 pr-4 font-semibold text-slate-800">
                            {row.websiteRegs.toLocaleString("en-IN")}
                          </td>
                          <td className="px-3 py-2.5 pr-4 font-semibold text-slate-800">
                            {row.coursePage.toLocaleString("en-IN")}
                          </td>
                          <td className="px-3 py-2.5 pr-4 font-semibold text-slate-900">
                            {row.total.toLocaleString("en-IN")}
                          </td>
                          <td className="px-3 py-2.5">
                            <div className="flex items-center gap-2">
                              <div className="h-2 flex-1 max-w-[120px] overflow-hidden rounded-full bg-slate-100">
                                <div
                                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500"
                                  style={{ width: `${sharePct}%` }}
                                />
                              </div>
                              <span className="text-xs font-semibold text-slate-600">{sharePct}%</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm lg:col-span-4">
            <div className="mb-2 flex flex-col gap-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-slate-900">Course overview</h2>
                <Button variant="link" className="h-auto p-0 text-xs text-violet-600" asChild>
                  <Link href={ADMIN_ENQUIRY_LINKS.courseOverviews}>Course CMS</Link>
                </Button>
              </div>
              <p className="text-[11px] leading-snug text-slate-500">
                Course details layouts: each row is one program type and how many course titles it contains.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-center text-[11px]">
              <div className="rounded-lg bg-slate-50 px-2 py-1.5">
                <p className="text-slate-500">Program types</p>
                <p className="text-base font-semibold text-slate-900">{data.courseDetails.length}</p>
              </div>
              <div className="rounded-lg bg-violet-50 px-2 py-1.5">
                <p className="text-violet-700">Course titles</p>
                <p className="text-base font-semibold text-violet-900">{totalCatalogCourses}</p>
              </div>
              <div className="rounded-lg bg-slate-50 px-2 py-1.5">
                <p className="text-slate-500">Programs</p>
                <p className="text-base font-semibold text-slate-900">{data.programsCount}</p>
              </div>
              <div className="rounded-lg bg-slate-50 px-2 py-1.5">
                <p className="text-slate-500">Schemas</p>
                <p className="text-base font-semibold text-slate-900">{data.courseSchemasCount}</p>
              </div>
            </div>
            <div className="mt-2 max-h-44 overflow-y-auto rounded-lg border border-slate-100">
              <ul className="divide-y divide-slate-100 text-[11px]">
                {courseOverviewByType.length === 0 ? (
                  <li className="px-2 py-3 text-center text-slate-500">No course details yet</li>
                ) : (
                  courseOverviewByType.map((row, i) => (
                    <li
                      key={`${row.type}-${i}`}
                      className="flex items-center justify-between gap-2 px-2 py-1.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-slate-800">{row.type}</p>
                        <p className="truncate text-[10px] text-slate-400">{row.program}</p>
                      </div>
                      <span className="shrink-0 font-semibold tabular-nums text-slate-600">
                        {row.courses}
                      </span>
                    </li>
                  ))
                )}
              </ul>
            </div>
            <p className="mt-2 text-center text-[10px] text-slate-400">
              <Link
                href={ADMIN_ENQUIRY_LINKS.programs}
                className="text-slate-500 underline-offset-2 hover:text-violet-600 hover:underline"
              >
                All programs
              </Link>
              <span className="mx-1.5 text-slate-300" aria-hidden>
                ·
              </span>
              <Link
                href={ADMIN_ENQUIRY_LINKS.courseSchemas}
                className="text-slate-500 underline-offset-2 hover:text-violet-600 hover:underline"
              >
                Course schemas
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
