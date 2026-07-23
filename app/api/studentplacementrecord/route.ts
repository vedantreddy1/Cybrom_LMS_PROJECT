// app/api/upload/route.ts

import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Student from "@/models/studentPlacementInfo";
import cloudinary from "@/lib/cloudinary";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const students: any[] = [];
  const filesToWrite: Promise<any>[] = [];

  for (let i = 0; i < 100; i++) {
    const student = {
      studentname: formData.get(`studentname_${i}`),
      collegename: formData.get(`collegename_${i}`),
      passoutyear: Number(formData.get(`passoutyear_${i}`) || 0),
      coursefromcollege: formData.get(`coursefromcollege_${i}`),
      coursefromcybrom: formData.get(`coursefromcybrom_${i}`),
      reviews: formData.get(`reviews_${i}`),
      ratings: Number(formData.get(`ratings_${i}`) || 0),
      placedat: formData.get(`placedat_${i}`),
      placedyear: Number(formData.get(`placedyear_${i}`) || 0),
      studentimage: "",
      companylogo: "",
      designation: formData.get(`designation_${i}`),
    };

    const studentImageFile = formData.get(`studentimage_${i}`) as File;
    const companyLogoFile = formData.get(`companylogo_${i}`) as File;
    const storageType = 'cloudinary';

    if (!student.studentname) break;

    // === Student Image Upload ===
    if (studentImageFile && studentImageFile.name) {
      const buffer = Buffer.from(await studentImageFile.arrayBuffer());

      if (storageType === "cloudinary") {
        try {
          await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
              { folder: "students", resource_type: "image" },
              (error, result) => {
                if (error) return reject(error);
                student.studentimage = result?.secure_url || "";
                resolve(result);
              }
            );
            stream.end(buffer);
          });
        } catch (err) {
          console.error("Cloudinary student image upload failed:", err);
        }
      }
    }

    // === Company Logo Upload ===
    if (companyLogoFile && companyLogoFile.name) {
      const buffer = Buffer.from(await companyLogoFile.arrayBuffer());
      if (storageType === "cloudinary") {
        try {
          await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
              { folder: "companies", resource_type: "image" },
              (error, result) => {
                if (error) return reject(error);
                student.companylogo = result?.secure_url || "";
                resolve(result);
              }
            );
            stream.end(buffer);
          });
        } catch (err) {
          console.error("Cloudinary company logo upload failed:", err);
        }
      }
    }
    students.push(student);
  }

  try {
    await Promise.all(filesToWrite);
    await ensureDb();
    await Student.insertMany(students);

    return NextResponse.json({
      success: true,
      message: "Students uploaded successfully",
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { success: false, message: "Upload failed", error },
      { status: 500 }
    );
  }
}

// get data
export async function GET(req: NextRequest) {
  await ensureDb();



  try {

    const students = await Student.find();

    return NextResponse.json(
      {
        success: true,
        data: students,
        message: "Students fetched successfully",
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
