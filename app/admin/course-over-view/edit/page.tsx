"use client";

import { useEffect, useState } from "react";
import axios from "axios";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import CourseTable from "@/components/CourseOverview/CourseTable";

export default function CourseListPage() {
  const [data, setData] = useState<any[]>([]);

  const fetchCourses = async () => {
    const res = await axios.get("/api/courseschema");
    const mapped = res.data.map((c: any) => ({
      _id: c._id,
      title: c.title,
      programTitle: c.program?.title,
      typeTitle: c.typeId?.title,
      duration: c.duration,
    }));
    setData(mapped);
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Link href="/admin/course-over-view/create">
          <Button>Create Course</Button>
        </Link>
      </div>
      <CourseTable data={data} />
    </div>
  );
}
