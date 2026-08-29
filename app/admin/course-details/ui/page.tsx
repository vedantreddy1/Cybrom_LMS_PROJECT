"use client";

import { useEffect, useState } from "react";
import axios from "axios";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import CourseTable from "@/components/CourseDetails/CourseTable";
import { toast } from "sonner"; // if you're using sonner for notifications
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function CourseListPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [subprogramFilter, setSubprogramFilter] = useState("all");

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/coursedetails");
      const mapped = res.data.map((c: any) => ({
        _id: c._id,
        title: c.title,
        programTitle: c.program?.title || "—",
        subprogramTitle: c.subprogramTitle ,
        type: c.type || "—",
        duration: c.duration || "—",
      }));
      setData(mapped);
       console.log(mapped);
    } catch (err: any) {
      setError(err.message || "Failed to load courses");
    } finally {
      setLoading(false);
    }
  };
 
 const subprograms = [
   "all",
   ...Array.from(
     new Set(data.map((item) => item.subprogramTitle).filter(Boolean)),
   ),
 ];
  const filteredData = data.filter((item) => {
    return (
      subprogramFilter === "all" || item.subprogramTitle === subprogramFilter
    );
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  if (loading) {
    return <div className="p-6 text-center">Loading courses…</div>;
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-600">
        Error: {error}
        <Button onClick={fetchCourses} className="ml-2">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Courses</h1>
        <Link href="/admin/course-details/create">
          <Button>Create Course</Button>
        </Link>
      </div>

      {data.length === 0 ? (
        <div className="p-6 text-center text-gray-500">
          No courses found. Click “Create Course” to add one.
        </div>
      ) : (
        <div>
          <Select
            value={subprogramFilter}
            onValueChange={(value) => {
              console.log("Selected", value);
              setSubprogramFilter(value);
            }}
          >
            <SelectTrigger className="w-[220px]">
              <SelectValue placeholder="All Subprograms" />
            </SelectTrigger>

            <SelectContent>
              {subprograms.map((sub) => (
                <SelectItem key={sub} value={sub}>
                  {sub === "all" ? "All Subprograms" : sub}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <CourseTable data={filteredData} />
        </div>
      )}
    </div>
  );
}
