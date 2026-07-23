'use client'

import { useEffect, useState } from 'react'
import * as React from 'react'
import {
    ColumnDef,
    ColumnFiltersState,
    SortingState,
    VisibilityState,
    getCoreRowModel,
    getFilteredRowModel,
    getSortedRowModel,
    useReactTable,
    flexRender,
} from '@tanstack/react-table'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ChevronDown, ChevronLeft, ChevronRight, Inbox, Search } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import Image from 'next/image'
import { cn } from '@/lib/utils'

/* ✅ Read More Component */
function ReadMore({
    text,
    limit = 60,
    tone = 'default',
}: {
    text: string
    limit?: number
    tone?: 'default' | 'muted'
}) {
    const [expanded, setExpanded] = React.useState(false)

    if (!text) return null

    const isLong = text.length > limit
    const displayText = expanded ? text : text.slice(0, limit) + (isLong ? "..." : "")

    return (
        <div
            className={cn(
                'max-w-[min(320px,42vw)] text-sm leading-relaxed',
                tone === 'muted' && 'text-muted-foreground'
            )}
        >
            <span>{displayText}</span>
            {isLong && (
                <button
                    type="button"
                    onClick={() => setExpanded(!expanded)}
                    className={cn(
                        'ml-1 text-xs font-medium underline-offset-4 hover:underline',
                        tone === 'muted'
                            ? 'text-primary'
                            : 'text-blue-600 dark:text-blue-400'
                    )}
                >
                    {expanded ? 'Read less' : 'Read more'}
                </button>
            )}
        </div>
    )
}

/* ✅ Skeleton Rows */
const TableSkeleton = ({
    columns,
    rows = 5,
    appearance,
}: {
    columns: number
    rows?: number
    appearance?: 'default' | 'admin'
}) => (
    <>
        {Array.from({ length: rows }).map((_, rowIndex) => (
            <TableRow
                key={`skeleton-${rowIndex}`}
                className={cn(
                    appearance === 'admin' &&
                        'border-border/40 [&_td]:px-4 [&_td]:py-3.5 [&_td:first-child]:pl-6 [&_td:last-child]:pr-6'
                )}
            >
                {Array.from({ length: columns }).map((_, colIndex) => (
                    <TableCell key={`skeleton-cell-${rowIndex}-${colIndex}`} className="py-4">
                        <Skeleton className="h-4 w-full max-w-[12rem]" />
                    </TableCell>
                ))}
            </TableRow>
        ))}
    </>
)

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
    pageCount: number
    currentPage: number
    onPageChange: (page: number) => void
    onSearch?: (query: string) => void
    isLoading?: boolean
    /** Column ids that should use the column’s `cell` renderer (e.g. badges) instead of auto text/image handling. */
    customRenderColumnIds?: string[]
    /** Card-style shell, search field polish, denser admin table (optional). */
    appearance?: 'default' | 'admin'
    density?: 'default' | 'compact'
    searchPlaceholder?: string
}

export function DataTable<TData, TValue>({
    columns,
    data,
    pageCount,
    currentPage,
    onPageChange,
    onSearch,
    isLoading = false,
    customRenderColumnIds,
    appearance = 'default',
    density = 'default',
    searchPlaceholder,
}: DataTableProps<TData, TValue>) {

    const [sorting, setSorting] = useState<SortingState>([])
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
    const [rowSelection, setRowSelection] = useState({})
    const [globalFilter, setGlobalFilter] = useState('')

    const table = useReactTable({
        data,
        columns,
        pageCount,
        manualPagination: true,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
        },
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
    })

    /* ✅ Debounced Search */
    useEffect(() => {
        const timeout = setTimeout(() => {
            onSearch?.(globalFilter)
        }, 800)
        return () => clearTimeout(timeout)
    }, [globalFilter, onSearch])

    const isAdmin = appearance === 'admin'
    const isCompact = isAdmin && density === 'compact'

    return (
        <main
            className={cn(
                'w-full',
                isAdmin &&
                    'overflow-hidden border border-border/70 bg-card text-card-foreground shadow-sm',
                isAdmin && (isCompact ? 'rounded-xl border-sky-100 bg-white/95 shadow-sky-100/80' : 'rounded-2xl')
            )}
        >
            {/* 🔍 Top Controls */}
            <nav
                className={cn(
                    'flex flex-wrap items-center gap-3',
                    isAdmin
                        ? cn(
                              'justify-between border-b border-border/60 bg-muted/25',
                              isCompact
                                  ? 'gap-2 border-sky-100 bg-gradient-to-r from-sky-50 via-white to-indigo-50 px-3 py-2'
                                  : 'gap-x-4 gap-y-3 px-4 py-3.5 md:px-5'
                          )
                        : 'gap-4'
                )}
            >
                {isLoading ? (
                    <Skeleton className={cn(isCompact ? 'h-8' : 'h-10', isAdmin ? 'w-full max-w-md' : 'w-80')} />
                ) : isAdmin ? (
                    <div className="relative min-w-0 flex-1 basis-[min(100%,28rem)]">
                        <Search className={cn("pointer-events-none absolute left-3 top-1/2 -translate-y-1/2", isCompact ? 'h-3.5 w-3.5 text-sky-500' : 'h-4 w-4 text-muted-foreground')} />
                        <Input
                            placeholder={searchPlaceholder || "Search title, slug, description…"}
                            value={globalFilter}
                            onChange={(e) => setGlobalFilter(e.target.value)}
                            className={cn(
                                "w-full rounded-lg border-border/80 bg-background pl-9 shadow-none",
                                isCompact ? 'h-8 border-sky-200 bg-white text-xs focus-visible:ring-sky-300' : 'h-10'
                            )}
                        />
                    </div>
                ) : (
                    <Input
                        placeholder="Search..."
                        value={globalFilter}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        className="max-w-sm"
                    />
                )}

                {!isLoading && (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="outline"
                                size={isAdmin ? 'sm' : 'default'}
                                className={cn(!isAdmin && 'ml-auto', 'shrink-0', isCompact && 'h-8 border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100')}
                            >
                                Columns <ChevronDown className="ml-2 h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Toggle View</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {table
                                .getAllColumns()
                                .filter((col) => col.getCanHide())
                                .map((column) => (
                                    <DropdownMenuCheckboxItem
                                        key={column.id}
                                        checked={column.getIsVisible()}
                                        onCheckedChange={(value) =>
                                            column.toggleVisibility(!!value)
                                        }
                                    >
                                        {column.id}
                                    </DropdownMenuCheckboxItem>
                                ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                )}
            </nav>

            {/* 📊 Table */}
            <section className={cn(!isAdmin && 'rounded-md border overflow-hidden')}>
                <Table
                    className={cn(
                        isAdmin && '[&_td]:border-border/30',
                        isCompact && 'text-xs'
                    )}
                    style={isAdmin ? { minWidth: table.getTotalSize() } : undefined}
                >
                    <TableHeader
                        className={
                            isAdmin
                                ? '[&_tr]:border-border/50 [&_tr:hover]:bg-transparent'
                                : undefined
                        }
                    >
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow
                                key={headerGroup.id}
                                className={cn(
                                    isAdmin && 'border-border/50 bg-muted/45 hover:bg-muted/45',
                                    isCompact && 'border-sky-100 bg-gradient-to-r from-sky-100/80 to-indigo-100/70 hover:from-sky-100 hover:to-indigo-100'
                                )}
                            >
                                {headerGroup.headers.map((header) => (
                                    <TableHead
                                        key={header.id}
                                        className={cn(
                                            isAdmin &&
                                                'whitespace-nowrap text-xs font-semibold uppercase tracking-wide text-muted-foreground',
                                            isAdmin &&
                                                (isCompact
                                                    ? 'h-9 px-2 text-sky-900 first:pl-3 last:pr-3'
                                                    : 'h-11 px-4 first:pl-6 last:pr-6')
                                        )}
                                        style={
                                            isAdmin
                                                ? { width: header.getSize() }
                                                : undefined
                                        }
                                    >
                                        {isLoading ? (
                                            <Skeleton className="h-4 w-20" />
                                        ) : header.isPlaceholder ? null : (
                                            flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )
                                        )}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>

                    <TableBody>
                        {isLoading ? (
                            <TableSkeleton
                                columns={columns.length}
                                appearance={appearance}
                            />
                        ) : table.getRowModel().rows.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    className={cn(
                                        'transition-colors',
                                        isAdmin
                                            ? cn(
                                                  'border-border/40 hover:bg-muted/35 [&_td]:whitespace-normal [&_td]:align-middle',
                                                  isCompact
                                                      ? 'border-sky-50 even:bg-sky-50/35 hover:bg-indigo-50/70 [&_td]:px-2 [&_td]:py-2 [&_td:first-child]:pl-3 [&_td:last-child]:pr-3'
                                                      : '[&_td]:px-4 [&_td]:py-3.5 [&_td:first-child]:pl-6 [&_td:last-child]:pr-6'
                                              )
                                            : 'hover:bg-muted/50'
                                    )}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell
                                            key={cell.id}
                                            className={cn(
                                                'align-middle',
                                                isAdmin && 'border-border/40 text-sm',
                                                isCompact && 'border-sky-50'
                                            )}
                                            style={
                                                isAdmin
                                                    ? { width: cell.column.getSize() }
                                                    : undefined
                                            }
                                        >
                                            {(() => {
                                                const colId = cell.column.id
                                                if (customRenderColumnIds?.includes(colId)) {
                                                    return flexRender(
                                                        cell.column.columnDef.cell,
                                                        cell.getContext()
                                                    )
                                                }

                                                const value = cell.getValue()

                                                /* 🖼️ Image */
                                                const isImage =
                                                    typeof value === 'string' &&
                                                    (/\.(jpg|jpeg|png|webp|gif|svg)$/i.test(value) ||
                                                        value.startsWith('http') ||
                                                        value.startsWith('data:image'))

                                                if (isImage) {
                                                    const src = value.startsWith('http')
                                                        ? value
                                                        : `/images/${value}`

                                                    return (
                                                        <Image
                                                            src={src}
                                                            alt="img"
                                                            width={40}
                                                            height={40}
                                                            className="rounded-md border object-cover"
                                                        />
                                                    )
                                                }

                                                /* 📝 Text */
                                                if (typeof value === 'string') {
                                                    return (
                                                        <ReadMore
                                                            text={value}
                                                            tone={isAdmin ? 'muted' : 'default'}
                                                        />
                                                    )
                                                }

                                                /* 🔢 Default */
                                                return flexRender(cell.column.columnDef.cell, cell.getContext())
                                            })()}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow className={cn(isAdmin && 'hover:bg-transparent')}>
                                <TableCell
                                    colSpan={columns.length}
                                    className={cn(
                                        'text-center',
                                        isAdmin
                                            ? 'h-auto px-6 py-16 text-muted-foreground'
                                            : 'h-24'
                                    )}
                                >
                                    {isAdmin ? (
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="rounded-full bg-muted/80 p-3">
                                                <Inbox
                                                    className="h-8 w-8 text-muted-foreground/70"
                                                    aria-hidden
                                                />
                                            </div>
                                            <p className="text-base font-medium text-foreground">
                                                No entries match
                                            </p>
                                            <p className="max-w-sm text-sm text-muted-foreground">
                                                Try a different search, or clear the search box to see
                                                all records.
                                            </p>
                                        </div>
                                    ) : (
                                        'No results found'
                                    )}
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </section>

            {/* 📄 Pagination */}
            <section
                className={cn(
                    'flex items-center justify-between text-sm',
                    isAdmin &&
                        cn(
                            'flex-col border-t border-border/60 bg-muted/20 sm:flex-row sm:justify-between',
                            isCompact ? 'gap-2 border-sky-100 bg-gradient-to-r from-sky-50 to-indigo-50 px-3 py-2' : 'gap-3 px-4 py-3.5 md:px-5'
                        )
                )}
            >
                <p
                    className={cn(
                        'text-muted-foreground',
                        !isAdmin && 'hidden',
                        isAdmin && 'w-full text-center text-xs sm:w-auto sm:text-left'
                    )}
                >
                    Showing page{' '}
                    <span className="font-medium tabular-nums text-foreground">
                        {currentPage}
                    </span>{' '}
                    of{' '}
                    <span className="font-medium tabular-nums text-foreground">
                        {pageCount}
                    </span>
                </p>
                <div
                    className={cn(
                        'flex items-center gap-2',
                        !isAdmin && 'w-full justify-between',
                        isAdmin && 'w-full justify-center sm:w-auto sm:justify-end'
                    )}
                >
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onPageChange(currentPage - 1)}
                        disabled={currentPage <= 1}
                        className={cn(isAdmin && 'gap-1')}
                    >
                        <ChevronLeft className="h-4 w-4" />
                        Previous
                    </Button>

                    {!isAdmin ? (
                        <span className="tabular-nums">
                            Page {currentPage} of {pageCount}
                        </span>
                    ) : null}

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onPageChange(currentPage + 1)}
                        disabled={currentPage >= pageCount}
                        className={cn(isAdmin && 'gap-1')}
                    >
                        Next
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </section>

        </main>
    )
}