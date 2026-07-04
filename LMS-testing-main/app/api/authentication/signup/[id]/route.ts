import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import SignUp from "@/models/authentication/signup";
import mongoose from 'mongoose';

export async function POST(req: NextRequest, context: any) {
  await ensureDb();

  try {
    const { id: query } = await context.params!;
    let users;
    if (query) {
      users = await SignUp.find({
        $or: [
          { name: { $regex: query, $options: "i" } },
          { email: { $regex: query, $options: "i" } },
          { contact: { $regex: query, $options: "i" } },
        ],
      });
    } else {
      users = await SignUp.find({});
    }
  
    return NextResponse.json({ data: users });
  } catch (err) {
    console.error("Search error:", err);
    return NextResponse.json(
      { error: "Failed to search users" },
      { status: 400 }
    );
  }
}

export async function GET(req: NextRequest, context: any) {
  await ensureDb();

  try {
    const { id } = await context.params!;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid user ID" },
        { status: 404 }
      );
    }
    let users = await SignUp.findById(id);
    if (!users) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ data: users });
  } catch (err) {
    console.error("Fetch error:", err);
    return NextResponse.json(
      { error: "Failed to fetch user" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, context: any) {
  await ensureDb();

  try {
    const { id } = await context.params!;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid user ID" },
        { status: 404 }
      );
    }
    await SignUp.findByIdAndDelete(id);
    return NextResponse.json({
      message: "User deleted successfully completed  ✅ ",
    });
  } catch (err) {
    console.error("Delete error:", err);
    return NextResponse.json(
      { error: "Failed to delete user" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: NextRequest, context: any) {
  await ensureDb();

  try {
    const { id } = await context.params!;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid user ID" },
        { status: 404 }
      );
    }

    const data = await req.json();

    const updateData: any = { ...data };
//No permissions was there if someone leave the organisation
    if(updateData.isActive==="inactive"){
      
      updateData.permissions = [];
      
    }

    await SignUp.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    return NextResponse.json({
      message: "User updated successfully ✅",
    });
  } catch (err) {
    console.error("Update error:", err);
    return NextResponse.json(
      { error: "Failed to update signup data" },
      { status: 400 }
    );
  }
}
