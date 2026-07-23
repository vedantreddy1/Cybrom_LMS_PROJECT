// /app/api/studentplacementrecord/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Student from "@/models/studentPlacementInfo";
import cloudinary from "@/lib/cloudinary";
// search

export async function GET(
  req: NextRequest,
  context: any
) {
  const { id } = await context.params;
  const searchQuery = id;


  await ensureDb();

  try {
    const students = await Student.find({
      $or: [
        { studentname: { $regex: searchQuery, $options: "i" } },
        { collegename: { $regex: searchQuery, $options: "i" } },
        { coursefromcollege: { $regex: searchQuery, $options: "i" } },
        { coursefromcybrom: { $regex: searchQuery, $options: "i" } },
        { placedat: { $regex: searchQuery, $options: "i" } },
      ],
    });

    if (!students.length) {
      return NextResponse.json(
        { success: false, message: "No students found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: students },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// get one
export async function POST(
  req: NextRequest,
  context: any
) {
  const { id } = await context.params;
  await ensureDb();



  try {
    const student = await Student.findById(id); // singular, not plural

    if (!student) {
      return NextResponse.json(
        { success: false, message: "Student not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: student }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// update data
export async function PATCH(req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;

  const formData = await req.formData();

  const existingStudent = await Student.findById(id);

  if (!existingStudent) {
    return NextResponse.json(
      { success: false, message: "Student not found" },
      { status: 404 }
    );
  }

  const updates: any = {
    studentname: formData.get("studentname"),
    collegename: formData.get("collegename"),
    passoutyear: Number(formData.get("passoutyear") || 0),
    coursefromcollege: formData.get("coursefromcollege"),
    coursefromcybrom: formData.get("coursefromcybrom"),
    reviews: formData.get("reviews"),
    ratings: Number(formData.get("ratings") || 0),
    placedat: formData.get("placedat"),
    placedyear: Number(formData.get("placedyear") || 0),
    designation: formData.get("designation"),
  };

  const studentImageFile = formData.get("studentimage") as File;
  const companyLogoFile = formData.get("companylogo") as File;
  const storageType = 'cloudinary'

  // === Helper to delete image from local or Cloudinary ===
  const deleteOldImage = async (urlOrFilename: string, folder: string) => {
    if (!urlOrFilename) return;

    // Cloudinary
    if (urlOrFilename.startsWith("http")) {
      const publicId = urlOrFilename
        .split("/")
        .slice(-1)[0]
        .split(".")[0];
      try {
        await cloudinary.uploader.destroy(`${folder}/${publicId}`);
      } catch (err) {
        console.error(`Failed to delete from Cloudinary: ${folder}/${publicId}`, err);
      }
    }
  };

  // === Upload Student Image ===
  if (studentImageFile && studentImageFile.name) {
    const buffer = Buffer.from(await studentImageFile.arrayBuffer());

    // Delete old image first
    await deleteOldImage(existingStudent.studentimage, "students");

    if (storageType === "cloudinary") {
      const result: any = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "students", resource_type: "image" },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );
        stream.end(buffer);
      });
      updates.studentimage = result.secure_url;
    }
  }

  // === Upload Company Logo ===
  if (companyLogoFile && companyLogoFile.name) {
    const buffer = Buffer.from(await companyLogoFile.arrayBuffer());

    // Delete old logo first
    await deleteOldImage(existingStudent.companylogo, "companies");

    if (storageType === "cloudinary") {
      const result: any = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "companies", resource_type: "image" },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );
        stream.end(buffer);
      });
      updates.companylogo = result.secure_url;
    }
  }

  // === Update student in DB ===
  try {
    await Student.findByIdAndUpdate(id, updates);
    return NextResponse.json({ success: true, message: "Student updated successfully" });
  } catch (error) {
    console.error("Student update failed:", error);
    return NextResponse.json(
      { success: false, message: "Update failed", error },
      { status: 500 }
    );
  }
}


// delete data

function getCloudinaryPublicId(url: string): string | null {
  const parts = url.split("/");
  const lastPart = parts[parts.length - 1];
  const [publicId] = lastPart.split(".");
  const folder = parts.slice(-2, -1)[0];

  return folder && publicId ? `${folder}/${publicId}` : null;
}



export async function DELETE(req: NextRequest, context: any) {
  await ensureDb();
  const { id } = await context.params;

  try {

    const student = await Student.findById(id);

    if (!student) {
      return NextResponse.json(
        { success: false, message: "Student not found" },
        { status: 404 }
      );
    }
    const deleteCloudinaryImage = async (url: string) => {
      if (url && url.startsWith("http")) {
        const publicId = getCloudinaryPublicId(url);
        if (publicId) {
          await cloudinary.uploader.destroy(publicId);
        }
      }
    };
    // Delete student image
    if (student.studentimage.startsWith("http")) {
      await deleteCloudinaryImage(student.studentimage);
    }
    if (student.companylogo.startsWith("http")) {
      await deleteCloudinaryImage(student.companylogo);
    }
    await Student.findByIdAndDelete(id);
    return NextResponse.json(
      { success: true, message: "Deleted successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 400 }
    );
  }
}


