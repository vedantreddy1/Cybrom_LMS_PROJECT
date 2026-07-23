"use client";

import { DataTable } from "@/components/ui/data-tables";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  BookOpen,
  Edit,
  Eye,
  FolderKanban,
  Image as ImageIcon,
  Layers3,
  MoreHorizontal,
  Plus,
  Tags,
  Trash,
} from "lucide-react";
import axios from "axios";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import MainHeading from "./MainHeading";
import { Badge } from "@/components/ui/badge";

type ProjectImage = { url?: string };
type ProjectContent = { title?: string; description?: string };
type ProjectTab = {
  tabHeading?: string;
  tabSubheading?: string;
  contents?: ProjectContent[];
  images?: ProjectImage[];
};
type ProjectGroup = {
  tabtitle?: string;
  types?: string[];
  tabs?: ProjectTab[];
};
type ProjectDoc = {
  _id: string;
  program?: string;
  subprogram?: string;
  projects?: ProjectGroup[];
};

const getProjectStats = (item: ProjectDoc) => {
  const groups = item.projects || [];
  const tabs = groups.flatMap((group) => group.tabs || []);
  const types = new Set(groups.flatMap((group) => group.types || []));
  const contentCount = tabs.reduce(
    (total, tab) => total + (tab.contents?.length || 0),
    0
  );
  const imageCount = tabs.reduce(
    (total, tab) => total + (tab.images?.length || 0),
    0
  );

  return {
    groupCount: groups.length,
    tabCount: tabs.length,
    typeCount: types.size,
    contentCount,
    imageCount,
    types: Array.from(types),
    firstImages: tabs.flatMap((tab) => tab.images || []).slice(0, 3),
  };
};

function MetricCard({
  title,
  value,
  icon: Icon,
  tone,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
  tone: string;
}) {
  return (
    <Card className={`overflow-hidden rounded-xl border-0 py-0 shadow-sm ${tone}`}>
      <CardContent className="flex items-center justify-between p-3">
        <div>
          <p className="text-xs font-medium opacity-80">{title}</p>
          <p className="mt-1 text-2xl font-semibold">{value}</p>
        </div>
        <div className="rounded-full bg-white/60 p-2">
          <Icon className="h-5 w-5" />
        </div>
      </CardContent>
    </Card>
  );
}

export default function FeaturesTable() {
  const [projects, setProjects] = useState<ProjectDoc[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);
  const router = useRouter();

  const api =
    process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      let response;

      if (searchQuery) {
        response = await axios.post(
          `${api}/api/secondPage/projects/${searchQuery}`
        );
        setProjects(response.data?.data || []);
      } else {
        response = await axios.get(`${api}/api/secondPage/projects`);
        setProjects(response.data?.data || []);
      }
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          "Failed to load project list ❌"
      );
    } finally {
      setLoading(false);
    }
  }, [api, searchQuery]);

  const summary = useMemo(() => {
    const stats = projects.map(getProjectStats);
    return {
      programs: projects.length,
      projectGroups: stats.reduce((total, item) => total + item.groupCount, 0),
      tabs: stats.reduce((total, item) => total + item.tabCount, 0),
      assets: stats.reduce((total, item) => total + item.imageCount, 0),
    };
  }, [projects]);

  const handleDelete = async (id: string) => {
    try {
      const res = await axios.delete(
        `${api}/api/secondPage/projects/${id}`
      );
      toast.success(res.data.message || "Deleted successfully");
      loadData();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete");
    }
  };

  const columns: ColumnDef<ProjectDoc>[] = [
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
            onCheckedChange={(value) =>
              table.toggleAllPageRowsSelected(!!value)
            }
          />
        </div>
      ),
      cell: ({ row }) => (
        <div className="w-7">
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) =>
              row.toggleSelected(!!value)
            }
          />
        </div>
      ),
    },

    {
      accessorKey: "program",
      size: 220,
      header: "Program",
      cell: ({ row }) => (
        <div className="w-[200px] space-y-1">
          <p className="truncate font-semibold text-sky-950">
            {row.original.program || "-"}
          </p>
          <Badge className="max-w-full truncate border-sky-200 bg-sky-50 text-sky-700">
            {row.original.subprogram || "No subprogram"}
          </Badge>
        </div>
      ),
    },

    {
      id: "overview",
      size: 260,
      header: "Overview",
      cell: ({ row }) => {
        const stats = getProjectStats(row.original);
        return (
          <div className="grid w-[240px] grid-cols-2 gap-1.5 text-xs">
            <Badge className="justify-start gap-1 border-indigo-200 bg-indigo-50 text-indigo-700">
              <Layers3 className="h-3 w-3" /> {stats.groupCount} groups
            </Badge>
            <Badge className="justify-start gap-1 border-emerald-200 bg-emerald-50 text-emerald-700">
              <BookOpen className="h-3 w-3" /> {stats.tabCount} tabs
            </Badge>
            <Badge className="justify-start gap-1 border-amber-200 bg-amber-50 text-amber-700">
              <Tags className="h-3 w-3" /> {stats.typeCount} types
            </Badge>
            <Badge className="justify-start gap-1 border-rose-200 bg-rose-50 text-rose-700">
              <ImageIcon className="h-3 w-3" /> {stats.imageCount} images
            </Badge>
          </div>
        );
      },
    },

    {
      accessorKey: "projects",
      size: 340,
      header: "Project Data",
      cell: ({ row }) => {
        const projectTabs = row.original?.projects || [];
        const stats = getProjectStats(row.original);

        return (
          <div className="w-[320px] space-y-2">
            {projectTabs.length > 0 ? (
              <>
                <div className="flex flex-wrap gap-1">
                  {projectTabs.slice(0, 3).map((tab, index) => (
                    <Badge
                      key={`${tab.tabtitle}-${index}`}
                      className="max-w-[145px] truncate border-violet-200 bg-violet-50 text-violet-700"
                    >
                      {tab.tabtitle || "Untitled tab"}
                    </Badge>
                  ))}
                  {projectTabs.length > 3 ? (
                    <Badge className="border-slate-200 bg-slate-50 text-slate-600">
                      +{projectTabs.length - 3}
                    </Badge>
                  ) : null}
                </div>

                <div className="flex flex-wrap gap-1">
                  {stats.types.slice(0, 4).map((type) => (
                    <span
                      key={type}
                      className="rounded-full bg-sky-100 px-2 py-0.5 text-[11px] font-medium text-sky-700"
                    >
                      {type}
                    </span>
                  ))}
                  {stats.types.length > 4 ? (
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
                      +{stats.types.length - 4} more
                    </span>
                  ) : null}
                </div>

                <p className="line-clamp-2 text-xs text-muted-foreground">
                  {projectTabs[0]?.tabs?.[0]?.tabHeading || "No tab heading"}{" "}
                  {projectTabs[0]?.tabs?.[0]?.tabSubheading
                    ? `- ${projectTabs[0].tabs?.[0]?.tabSubheading}`
                    : ""}
                </p>
              </>
            ) : (
              <p className="text-sm italic text-muted-foreground">No project data</p>
            )}
          </div>
        );
      },
    },

    {
      id: "preview",
      size: 130,
      header: "Preview",
      cell: ({ row }) => {
        const images = getProjectStats(row.original).firstImages;
        return (
          <div className="flex w-[110px] items-center gap-1">
            {images.length ? (
              images.map((image, index) => (
                <div
                  key={`${image.url}-${index}`}
                  className="h-10 w-10 overflow-hidden rounded-lg border border-sky-100 bg-sky-50"
                >
                  {image.url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={image.url}
                      alt="Project preview"
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
              ))
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50">
                <ImageIcon className="h-4 w-4 text-slate-400" />
              </div>
            )}
          </div>
        );
      },
    },

    {
      id: "actions",
      size: 76,
      header: "Actions",
      cell: ({ row }) => {
        const item = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>

              <DropdownMenuItem
                onClick={() =>
                  router.push(
                    `/admin/secondPage/projects/${item._id}/view`
                  )
                }
              >
                <Eye className="mr-2 h-4 w-4" /> View
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() =>
                  router.push(
                    `/admin/secondPage/projects/${item._id}/edit`
                  )
                }
              >
                <Edit className="mr-2 h-4 w-4" /> Update
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => handleDelete(item._id)}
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
    <section className="w-full space-y-3 bg-gradient-to-br from-sky-50 via-white to-violet-50 p-2 md:p-3">
      <Card className="overflow-hidden rounded-2xl border-sky-100 bg-white/90 py-0 shadow-sm shadow-sky-100/70">
        <CardHeader className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="rounded-full border-sky-200 bg-sky-100 text-sky-700">
                <FolderKanban className="h-3.5 w-3.5" />
                Projects CMS
              </Badge>
              <Badge className="rounded-full border-violet-200 bg-violet-100 text-violet-700">
                {summary.programs} programs
              </Badge>
            </div>
            <CardTitle className="mt-2 bg-gradient-to-r from-sky-700 via-indigo-700 to-violet-700 bg-clip-text text-2xl font-semibold tracking-tight text-transparent">
              Project Sections
            </CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage project tabs, type filters, content blocks, and preview assets.
            </p>
          </div>

          <Button
            asChild
            className="bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-sm shadow-sky-200 hover:from-sky-700 hover:to-indigo-700"
          >
            <Link href="/admin/secondPage/projects/create">
              <Plus className="h-4 w-4" />
              Create Project
            </Link>
          </Button>
        </CardHeader>
      </Card>

      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Programs"
          value={summary.programs}
          icon={FolderKanban}
          tone="bg-sky-100 text-sky-800"
        />
        <MetricCard
          title="Project Groups"
          value={summary.projectGroups}
          icon={Layers3}
          tone="bg-indigo-100 text-indigo-800"
        />
        <MetricCard
          title="Tabs"
          value={summary.tabs}
          icon={BookOpen}
          tone="bg-emerald-100 text-emerald-800"
        />
        <MetricCard
          title="Images"
          value={summary.assets}
          icon={ImageIcon}
          tone="bg-violet-100 text-violet-800"
        />
      </div>

      <Card className="rounded-2xl border-indigo-100 bg-white/90 p-3 shadow-sm shadow-indigo-100/70">
        <MainHeading />
      </Card>

      <DataTable
        columns={columns}
        data={projects}
        onSearch={setSearchQuery}
        isLoading={loading}
        pageCount={pageCount}
        currentPage={page}
        onPageChange={setPage}
        appearance="admin"
        density="compact"
        searchPlaceholder="Search program, subprogram, project..."
        customRenderColumnIds={[
          "select",
          "program",
          "overview",
          "projects",
          "preview",
          "actions",
        ]}
      />
    </section>
  );
}
