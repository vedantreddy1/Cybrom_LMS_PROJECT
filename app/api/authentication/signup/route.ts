import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import SignUp from "@/models/authentication/signup";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  await ensureDb();
  const { name, email, contact, password, permissions,isActive,accessNote,assignedBy } = await req.json();

  try {
    // ✅ Check if any user already exists
    const existingUser = await SignUp.findOne({email});

    // if(existingUser.email==email){
    //     return NextResponse.json(
    //       {
    //         message:
    //           "User Already Exist!!!",
    //       },
    //       { status: 403 },
    //     );
    // }

    // if (existingUser) {
    //   return NextResponse.json(
    //     { message: "Super_User already registered. New registrations are not allowed ❌" },
    //     { status: 403 }
    //   );
    // }
     if(existingUser){
        return NextResponse.json(
          {
            message:
              "User Already Exist!!!",
          },
          { status: 409 },
        );
    }

    const hashedPassword = await bcrypt.hash(password, 8);

    await SignUp.create({
      name,
      contact,
      email,
      password: hashedPassword,
      permissions,
      isActive,
      accessNote,
      assignedBy
    });

    return NextResponse.json({ message: "User registration successfully completed ✅" });
  } catch (error) {
    return NextResponse.json({ error, message: "User registration failed ❌" });
  }
}


export async function GET(req: NextRequest) {
  try {
    await ensureDb();
    const { searchParams } = new URL(req.url);

    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    const skip = (page - 1) * limit;
    const total = await SignUp.countDocuments();
    const users = await SignUp.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return NextResponse.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      users,
    });
  } catch (error) {
    console.error("GET /api/certificate error:", error);
    return NextResponse.json(
      { error: "Failed to fetch certificates" },
      { status: 500 }
    );
  }
}
