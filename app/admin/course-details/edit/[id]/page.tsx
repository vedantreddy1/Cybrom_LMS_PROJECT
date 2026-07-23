"use client";


import CourseForm from "@/components/CourseDetails/CourseSchemaForm";
import axios from "axios";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditCoursePage() {
  const [programs, setPrograms] = useState<any[]>([]);
  const [courseData, setCourseData] = useState<any>(null);
  const router = useRouter();
  const params = useParams();
  const { id } = params;

  useEffect(() => {
 
    axios.get(`/api/coursedetails/${id}`).then((res) => setCourseData(res.data));
  }, [id]);

  if (!courseData) return <div>Loading...</div>;
console.log("Edit Data",courseData)
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Edit Course</h1>
      <CourseForm
        initialData={courseData}

        onSuccess={() => router.push("/admin/course-details/ui")}
      />
    </div>
  );
}
