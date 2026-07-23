"use client";


import CourseForm from "@/components/CourseDetails/CourseSchemaForm";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function CreateCoursePage() {

  const router = useRouter();

 

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Create Course</h1>
      <CourseForm

        onSuccess={() => router.push("/admin/course-details/ui")}
      />
    </div>
  );
}
