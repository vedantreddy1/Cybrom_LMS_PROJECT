"use server";

import { connectDB } from "@/lib/db";
import RegistrationForm from "@/models/registrationform";

export async function submitRegisterForm(formData: any) {
  try {
    await connectDB();
    const newEntry = await RegistrationForm.create({
      name: formData.name,
      contact: formData.mobile,
      branch: formData.branch,
      email: formData.email,
      courseInterest: formData.courseInterest,
      message: formData.message|| "",

    });
    return { success: true, message: "Form submitted successfully!" };
  } catch (err: any) {
    return { success: false, error: err.message || "Something went wrong" };
  }
}
