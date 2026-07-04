"use client";

import { useEffect, useState } from "react";
import axios from "axios";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import CourseTable from "@/components/CourseDetails/CourseTable";
import { toast } from "sonner"; // if you're using sonner for notifications

export default function CourseListPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/coursedetails");
      const mapped = res.data.map((c: any) => ({
        _id: c._id,
        title: c.title,
        programTitle: c.program?.title || "—",
        type: c.type || "—",
        duration: c.duration || "—",
      }));
      setData(mapped);
    } catch (err: any) {
      setError(err.message || "Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  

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
        <CourseTable data={data}  />
      )}
    </div>
  );
}
