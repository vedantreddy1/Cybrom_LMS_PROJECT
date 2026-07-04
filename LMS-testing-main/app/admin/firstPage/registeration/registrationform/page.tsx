"use client";

import { DataTable } from "@/components/ui/data-tables";
import React, { useCallback, useEffect, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  CalendarDays,
  MoreHorizontal,
  Trash,
  ArrowUpDown,
  Download,
  Filter,
  RefreshCcw,
  Users,
} from "lucide-react";
import axios from "axios";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import * as XLSX from "xlsx";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type Contact = {
  _id: string;
  name: string;
  email: string;
  contact: string;
  branch: string;
  courseInterest?: string;
  message?: string;
  createdAt: string;
};

type ExportFormat = "xlsx" | "csv" | "pdf";
type ExportRow = Record<string, string>;

const DATE_TIME_FORMATTER = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Kolkata",
});

const getIndiaDateInputValue = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).formatToParts(date);

  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
};

const formatRegistrationDate = (value?: string) => {
  if (!value) return "-";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";

  return DATE_TIME_FORMATTER.format(date).replace(",", "");
};

const getExportRows = (data: Contact[]): ExportRow[] =>
  data.map((item) => ({
    Name: item.name || "-",
    Email: item.email || "-",
    Contact: `+91 ${item.contact || "-"}`,
    Branch: item.branch || "-",
    "Course Interest": item.courseInterest || "-",
    Message: item.message || "-",
    "Registered At": formatRegistrationDate(item.createdAt),
  }));

const downloadBlob = (blob: Blob, fileName: string) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};

const escapePdfText = (value: string) =>
  value
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");

const clipText = (value: string, length: number) =>
  value.length > length ? `${value.slice(0, Math.max(0, length - 3))}...` : value;

const padText = (value: string, length: number) =>
  clipText(value, length).padEnd(length, " ");

const createPdfBlob = (title: string, rows: ExportRow[]) => {
  const columns = [
    ["Name", 18],
    ["Email", 28],
    ["Contact", 16],
    ["Branch", 14],
    ["Course Interest", 20],
    ["Registered At", 22],
  ] as const;

  const lines = [
    title,
    `Generated: ${formatRegistrationDate(new Date().toISOString())}`,
    "",
    columns.map(([label, width]) => padText(label, width)).join(" "),
    columns.map(([, width]) => "-".repeat(width)).join(" "),
    ...rows.map((row) =>
      columns
        .map(([label, width]) => padText(String(row[label] || "-"), width))
        .join(" ")
    ),
  ];

  if (!rows.length) {
    lines.push("", "No records found.");
  }

  const pages = Array.from(
    { length: Math.ceil(lines.length / 42) || 1 },
    (_, index) => lines.slice(index * 42, index * 42 + 42)
  );

  const objects: string[] = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>",
  ];
  const kids: string[] = [];

  pages.forEach((pageLines) => {
    const pageObjectNumber = objects.length + 1;
    const contentObjectNumber = pageObjectNumber + 1;
    kids.push(`${pageObjectNumber} 0 R`);

    const stream = [
      "BT",
      "/F1 8 Tf",
      "36 560 Td",
      "11 TL",
      ...pageLines.map((line, index) =>
        index === 0
          ? `(${escapePdfText(line)}) Tj`
          : `T* (${escapePdfText(line)}) Tj`
      ),
      "ET",
    ].join("\n");

    objects.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 3 0 R >> >> /Contents ${contentObjectNumber} 0 R >>`,
      `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
    );
  });

  objects[1] = `<< /Type /Pages /Kids [${kids.join(" ")}] /Count ${pages.length} >>`;

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets[index + 1] = pdf.length;
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
};

function HoverPreview({
  value,
  className,
  children,
}: {
  value?: string | number | null;
  className: string;
  children?: React.ReactNode;
}) {
  const text = String(value || "-");
  const showTooltip = text.length > 18;

  const content = (
    <div className={className} title={!showTooltip ? text : undefined}>
      {children || text}
    </div>
  );

  if (!showTooltip) return content;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{content}</TooltipTrigger>
      <TooltipContent
        side="top"
        sideOffset={8}
        className="max-w-sm whitespace-normal break-words bg-popover px-3 py-2 text-sm leading-relaxed text-popover-foreground shadow-lg"
      >
        {text}
      </TooltipContent>
    </Tooltip>
  );
}

export default function RegisteredStudents() {
  const [register, setRegister] = useState<Contact[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [fromDate, setFromDate] = useState<string>("");
  const [toDate, setToDate] = useState<string>("");

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";
  const [showAll, setShowAll] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      let response;

      if (searchQuery) {
        response = await axios.post(
          `${api}/api/firstpage/registerform/${searchQuery}`
        );
        const rows = response.data.data || [];
        setRegister(rows);
        setPageCount(1);
        setTotalRecords(rows.length);
      } else {
        const params = new URLSearchParams({
          page: page.toString(),
          limit: showAll ? "10000" : "10",
        });

        if (fromDate) params.append("from", fromDate);
        if (toDate) params.append("to", toDate);

        response = await axios.get(
          `${api}/api/firstpage/registerform?${params.toString()}`
        );


        setRegister(response.data.data || []);
        setPageCount(response.data?.pagination?.totalPages || 1);
        setTotalRecords(response.data?.pagination?.total || 0);
      }
    } catch (error: any) {

      toast.error(error?.response?.data?.message || "Failed to load registrations");
    } finally {
      setLoading(false);
    }
  }, [api, fromDate, page, searchQuery, showAll, toDate]);

  const handleDelete = async (id: any) => {
    try {
      const res = await axios.delete(`${api}/api/firstpage/registerform/${id}`);
      toast(res.data.message || "Contact deleted successfully");
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const exportData = (data: Contact[], fileName: string, format: ExportFormat) => {
    const rows = getExportRows(data);

    if (format === "pdf") {
      downloadBlob(
        createPdfBlob("Registration Enquiries", rows),
        `${fileName}.pdf`
      );
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(rows);

    if (format === "csv") {
      const csv = XLSX.utils.sheet_to_csv(worksheet);
      downloadBlob(
        new Blob([csv], { type: "text/csv;charset=utf-8;" }),
        `${fileName}.csv`
      );
      return;
    }

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Registered");
    XLSX.writeFile(workbook, `${fileName}.xlsx`);
  };

  const handleDownloadAll = async (format: ExportFormat) => {
    try {
      const res = await axios.get(
        `${api}/api/firstpage/registerform?limit=100`
      );
      exportData(res.data.data || [], "all-registered-students", format);
    } catch (err) {
      toast.error("Failed to download all records");
    }
  };

  const handleDownloadFiltered = (format: ExportFormat) => {
    exportData(register, "filtered-registered-students", format);
  };

  const handleDownloadToday = async (format: ExportFormat) => {
    try {
      const today = getIndiaDateInputValue();
      const res = await axios.get(
        `${api}/api/firstpage/registerform?from=${today}&to=${today}&limit=100`
      );
      exportData(res.data.data || [], "today-registered-students", format);
    } catch (err) {
      toast.error("Failed to download today's data");
    }
  };

  const handleFilterToday = () => {
    const today = getIndiaDateInputValue();
    setFromDate(today);
    setToDate(today);
    setPage(1);
  };

  const handleClearFilters = () => {
    setFromDate("");
    setToDate("");
    setSearchQuery("");
    setShowAll(false);
    setPage(1);
  };

  const columns: ColumnDef<Contact>[] = [
    {
      id: "select",
      size: 42,
      header: ({ table }) => (
        <div className="w-7">
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
            aria-label="Select all rows"
          />
        </div>
      ),
      cell: ({ row }) => (
        <div className="w-7">
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
          />
        </div>
      ),
    },
    {
      accessorKey: "name",
      size: 145,
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="w-[125px] justify-start px-0"
          onClick={() =>
            column.toggleSorting(column.getIsSorted() === "asc")
          }
        >
          Name
          <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => (
        <HoverPreview
          value={String(row.getValue("name") || "-")}
          className="w-[125px] truncate font-medium capitalize text-foreground"
        />
      ),
    },
    {
      accessorKey: "email",
      size: 215,
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="w-[195px] justify-start px-0"
          onClick={() =>
            column.toggleSorting(column.getIsSorted() === "asc")
          }
        >
          Email
          <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => (
        <HoverPreview
          value={String(row.getValue("email") || "-")}
          className="w-[195px] truncate text-muted-foreground lowercase"
        />
      ),
    },
    {
      accessorKey: "contact",
      size: 125,
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="w-[105px] justify-start px-0"
          onClick={() =>
            column.toggleSorting(column.getIsSorted() === "asc")
          }
        >
          Contact
          <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="w-[105px]">
          <Badge
            variant="outline"
            className="border-sky-200 bg-sky-50 font-mono text-[11px] text-sky-700"
          >
            +91 {String(row.getValue("contact") || "-")}
          </Badge>
        </div>
      ),
    },
    {
      accessorKey: "branch",
      size: 125,
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="w-[105px] justify-start px-0"
          onClick={() =>
            column.toggleSorting(column.getIsSorted() === "asc")
          }
        >
          Branch
          <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => (
        <HoverPreview
          value={String(row.getValue("branch") || "-")}
          className="w-[105px] truncate"
        >
          <Badge className="max-w-full truncate border-emerald-200 bg-emerald-50 capitalize text-emerald-700">
            {String(row.getValue("branch") || "-")}
          </Badge>
        </HoverPreview>
      ),
    },
    {
      accessorKey: "courseInterest",
      size: 185,
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="w-[165px] justify-start px-0"
          onClick={() =>
            column.toggleSorting(column.getIsSorted() === "asc")
          }
        >
          Course Interest
          <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => (
        <HoverPreview
          value={String(row.getValue("courseInterest") || "-")}
          className="w-[165px] truncate text-sm capitalize"
        />
      ),
    },
    {
      accessorKey: "message",
      size: 220,
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="w-[200px] justify-start px-0"
          onClick={() =>
            column.toggleSorting(column.getIsSorted() === "asc")
          }
        >
          Message
          <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => (
        <HoverPreview
          value={String(row.getValue("message") || "-")}
          className="w-[200px] truncate text-sm leading-relaxed text-muted-foreground"
        />
      ),
    },
    {
      accessorKey: "createdAt",
      size: 165,
      header: ({ column }) => (
        <Button
          variant="ghost"
          className="w-[145px] justify-start px-0"
          onClick={() =>
            column.toggleSorting(column.getIsSorted() === "asc")
          }
        >
          Date
          <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => {
        const value = row.getValue("createdAt");
        return (
          <div className="flex w-[145px] items-center gap-1.5 text-xs text-indigo-700">
            <CalendarDays className="h-3.5 w-3.5 text-indigo-500" />
            <span className="truncate">{formatRegistrationDate(String(value || ""))}</span>
          </div>
        );
      }
    },
    {
      id: "actions",
      size: 64,
      header: "Actions",
      cell: ({ row }) => {
        const register = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => handleDelete(register._id)}
                className="text-destructive focus:text-destructive"
              >
                <Trash className="mr-2 h-4 w-4" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <section className="w-full space-y-2 bg-gradient-to-br from-sky-50 via-white to-indigo-50 p-2 md:p-3">
      <Card className="overflow-hidden rounded-xl border-sky-100 bg-white/90 py-0 shadow-sm shadow-sky-100/70">
        <CardHeader className="gap-3 p-3">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="bg-gradient-to-r from-sky-700 via-indigo-700 to-violet-700 bg-clip-text text-lg font-semibold tracking-tight text-transparent">
                Registration Enquiries
              </CardTitle>
              <Badge className="h-6 gap-1 rounded-full border-sky-200 bg-sky-100 px-2 text-xs text-sky-700">
                <Users className="h-3.5 w-3.5" />
                {totalRecords}
              </Badge>
              {showAll ? (
                <Badge className="h-6 rounded-full border-violet-200 bg-violet-100 px-2 text-xs text-violet-700">
                  All
                </Badge>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 gap-1.5 border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                  >
                    <Filter className="h-3.5 w-3.5" /> Today
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Quick Filters</DropdownMenuLabel>
                  <DropdownMenuItem onClick={handleFilterToday}>
                    Filter today
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    size="sm"
                    className="h-8 gap-1.5 bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-sm shadow-sky-200 hover:from-sky-700 hover:to-indigo-700"
                  >
                    <Download className="h-3.5 w-3.5" /> Download
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  <DropdownMenuLabel>All records</DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => handleDownloadAll("xlsx")}>
                    Excel (.xlsx)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDownloadAll("csv")}>
                    CSV (.csv)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDownloadAll("pdf")}>
                    PDF (.pdf)
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />
                  <DropdownMenuLabel>Filtered/current view</DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => handleDownloadFiltered("xlsx")}>
                    Excel (.xlsx)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDownloadFiltered("csv")}>
                    CSV (.csv)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDownloadFiltered("pdf")}>
                    PDF (.pdf)
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />
                  <DropdownMenuLabel>Today</DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => handleDownloadToday("xlsx")}>
                    Excel (.xlsx)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDownloadToday("csv")}>
                    CSV (.csv)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleDownloadToday("pdf")}>
                    PDF (.pdf)
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAll(!showAll)}
                className="h-8 border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100"
              >
                {showAll ? "Paginated" : "Show All"}
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-2 rounded-lg border border-sky-100 bg-gradient-to-r from-sky-50 to-indigo-50 p-2">
            <div className="space-y-1">
              <label className="text-[10px] font-medium uppercase tracking-wide text-sky-700">
                From date
              </label>
              <Input
                type="date"
                value={fromDate}
                className="h-8 w-[155px] border-sky-200 bg-white text-xs focus-visible:ring-sky-300"
                onChange={(e) => {
                  setFromDate(e.target.value);
                  setPage(1);
                }}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-medium uppercase tracking-wide text-indigo-700">
                To date
              </label>
              <Input
                type="date"
                value={toDate}
                className="h-8 w-[155px] border-indigo-200 bg-white text-xs focus-visible:ring-indigo-300"
                onChange={(e) => {
                  setToDate(e.target.value);
                  setPage(1);
                }}
              />
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleClearFilters}
              className="h-8 gap-1.5 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
              disabled={!fromDate && !toDate && !showAll}
            >
              <RefreshCcw className="h-3.5 w-3.5" /> Clear
            </Button>
          </div>
        </CardHeader>
      </Card>

      <DataTable
        columns={columns}
        data={register}
        onSearch={setSearchQuery}
        isLoading={loading}
        pageCount={pageCount}
        currentPage={page}
        onPageChange={setPage}
        appearance="admin"
        density="compact"
        searchPlaceholder="Search name, email, contact..."
        customRenderColumnIds={[
          "select",
          "name",
          "email",
          "contact",
          "branch",
          "courseInterest",
          "message",
          "createdAt",
          "actions",
        ]}
      />
    </section>
  );
}
