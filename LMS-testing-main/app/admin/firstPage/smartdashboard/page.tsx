"use client";

import { DataTable } from "@/components/ui/data-tables";
import React, { useCallback, useEffect, useState } from "react";
import {
  mydata,
  smartDashboardCustomColumnIds,
  type SmartDashboardForm,
} from "./components/columns";
import axios from "axios";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Plus,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function SmartDashboardPage() {
  const [smartdashboard, setSmartdashboard] = useState<SmartDashboardForm[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);
  const [totalRecords, setTotalRecords] = useState<number | null>(null);

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      let response;
      if (searchQuery) {
        response = await axios.post(
          `${api}/api/smartdashboard/${encodeURIComponent(searchQuery)}`
        );
        setSmartdashboard(response.data?.data || []);
        setPageCount(1);
      } else {
        response = await axios.get(
          `${api}/api/smartdashboard?page=${page}&limit=8`
        );
        setSmartdashboard(response?.data?.data || []);
        const p = response?.data?.pagination;
        setPageCount(p?.totalPages ?? response?.data?.totalPages ?? 1);
        setTotalRecords(p?.total ?? null);
      }
    } catch {
      setSmartdashboard([]);
      setPageCount(1);
    } finally {
      setLoading(false);
    }
  }, [api, page, searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPage(1);
  };

  useEffect(() => {
    loadData();
  }, [loadData]);

  const atCapacity = (totalRecords ?? 0) >= 1;
  const canAdd = !atCapacity;

  return (
    <div className="min-w-0 space-y-8 p-4 pb-12 md:p-6">
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-primary/5 via-card to-card",
          "shadow-sm"
        )}
      >
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl"
          aria-hidden
        />

        <div className="relative flex flex-col gap-6 p-6 md:flex-row md:items-start md:justify-between md:p-8">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="gap-1 font-normal">
                <Sparkles className="h-3 w-3" />
                First page
              </Badge>
              <span className="text-xs text-muted-foreground">
                Homepage · Smart dashboard block
              </span>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <LayoutDashboard className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  Smart dashboard
                </h1>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground md:text-base">
                  Manage the dashboard section title, slug, and content cards shown on the
                  site. Only one entry is allowed—edit it or replace assets from here.
                </p>
              </div>
            </div>
          </div>

          <Card className="w-full shrink-0 border-border/80 bg-background/80 shadow-none backdrop-blur-sm md:max-w-xs">
            <CardHeader className="pb-2 pt-4">
              <CardTitle className="flex items-center gap-2 text-sm font-medium">
                <BookOpen className="h-4 w-4 text-muted-foreground" />
                Quick stats
              </CardTitle>
              <CardDescription>
                {loading
                  ? "Loading…"
                  : totalRecords != null
                    ? `${totalRecords} record${totalRecords === 1 ? "" : "s"} in database`
                    : `${smartdashboard.length} on this page`}
              </CardDescription>
            </CardHeader>
            <CardContent className="pb-4 pt-0">
              <Button
                asChild
                className="w-full gap-2"
                disabled={!canAdd}
                title={
                  atCapacity
                    ? "Only one smart dashboard entry is allowed. Edit the existing one."
                    : undefined
                }
              >
                <Link href="/admin/firstPage/smartdashboard/create">
                  <Plus className="h-4 w-4" />
                  New dashboard
                </Link>
              </Button>
              {atCapacity ? (
                <p className="mt-3 text-xs text-muted-foreground">
                  Entry limit reached. Use <strong>Update</strong> in the row actions below to
                  edit.
                </p>
              ) : null}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">All entries</h2>
            <p className="text-sm text-muted-foreground">
              Search by title, slug, or description. Results update as you type.
            </p>
          </div>
        </div>

        <DataTable
          columns={mydata({ refreshData: loadData })}
          data={smartdashboard}
          onSearch={handleSearch}
          isLoading={loading}
          pageCount={pageCount}
          currentPage={page}
          onPageChange={setPage}
          customRenderColumnIds={[...smartDashboardCustomColumnIds]}
          appearance="admin"
        />
      </div>
    </div>
  );
}
