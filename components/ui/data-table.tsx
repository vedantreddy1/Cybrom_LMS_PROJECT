// components/ui/data-table.tsx
"use client";

import {
  SortingState,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
  getSortedRowModel,
  getFilteredRowModel,
  ColumnDef,
  VisibilityState,
} from "@tanstack/react-table";
import * as React from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  loading?: boolean;
  /** Minimum width so horizontal scroll activates instead of crushing columns */
  tableMinWidthClassName?: string;
  /** Tighter padding, smaller type, optional zebra rows */
  compact?: boolean;
  /** Extra classes on the bordered table card */
  tableCardClassName?: string;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  loading = false,
  /** Omit min-width so tables can shrink/wrap; pass `min-w-[640px]` if you need a horizontal scroll table. */
  tableMinWidthClassName,
  compact = false,
  tableCardClassName,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [globalFilter, setGlobalFilter] = React.useState("");

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      globalFilter,
    },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="w-full min-w-0">
      <div className="flex flex-col gap-3 pb-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pt-0">
        <Input
          placeholder="Search..."
          value={globalFilter ?? ""}
          onChange={(event) => setGlobalFilter(event.target.value)}
          className={cn("w-full sm:max-w-sm", compact && "h-8 text-xs")}
          aria-label="Filter table"
        />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className={cn("w-full shrink-0 sm:ml-auto sm:w-auto", compact && "h-8 text-xs")}
            >
              Columns
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  checked={column.getIsVisible()}
                  onCheckedChange={(value) => column.toggleVisibility(!!value)}
                >
                  {column.id}
                </DropdownMenuCheckboxItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Single horizontal scroll owner — isolate so the page/body does not also scroll sideways */}
      <div
        className={cn(
          "relative isolate max-w-full min-w-0 overflow-x-auto overscroll-x-contain rounded-xl border border-border/80 bg-card shadow-sm [scrollbar-gutter:stable]",
          tableCardClassName
        )}
      >
        <Table
          disableScrollContainer
          className={cn(
            "w-full min-w-0 table-auto",
            tableMinWidthClassName ?? "min-w-[640px]",
            compact &&
              "text-xs [&_tbody_td]:px-2 [&_tbody_td]:py-1.5 [&_thead_th]:h-8 [&_thead_th]:px-2 [&_thead_th]:py-1.5 [&_thead_th]:text-[11px] [&_thead_th]:font-semibold [&_thead_th]:uppercase [&_thead_th]:tracking-wider [&_thead_th]:text-muted-foreground"
          )}
        >
          <TableHeader className="[&_tr]:border-b">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent">
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className={cn(
                      "select-none border-b bg-muted/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-muted/75",
                      header.column.getCanSort() && "cursor-pointer",
                      !header.column.getCanSort() && "cursor-default",
                      header.column.columnDef.meta?.headerClassName
                    )}
                    onClick={
                      header.column.getCanSort()
                        ? header.column.getToggleSortingHandler()
                        : undefined
                    }
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {header.column.getIsSorted() ? (
                      <span className="ml-1 inline text-muted-foreground" aria-hidden>
                        {header.column.getIsSorted() === "asc" ? "▲" : "▼"}
                      </span>
                    ) : null}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {loading ? (
              Array.from({ length: 5 }).map((_, rowIndex) => (
                <TableRow key={`skeleton-${rowIndex}`}>
                  {columns.map((_, colIndex) => (
                    <TableCell key={`skeleton-${rowIndex}-${colIndex}`}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className={cn(compact && row.index % 2 === 1 && "bg-muted/25")}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={cn(cell.column.columnDef.meta?.cellClassName)}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {!loading && (
        <div className="flex flex-col gap-3 pt-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <div
            className={cn(
              "flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground",
              compact ? "text-xs" : "text-sm"
            )}
          >
            <span>{table.getFilteredRowModel().rows.length} rows</span>
            <span className="hidden sm:inline" aria-hidden>
              ·
            </span>
            <span>
              Page {table.getState().pagination.pageIndex + 1} of{" "}
              {Math.max(1, table.getPageCount())}
            </span>
          </div>
          <div className="flex w-full gap-2 sm:w-auto sm:justify-end">
            <Button
              variant="outline"
              size="sm"
              className={cn("flex-1 sm:flex-initial", compact && "h-8 text-xs")}
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              className={cn("flex-1 sm:flex-initial", compact && "h-8 text-xs")}
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
