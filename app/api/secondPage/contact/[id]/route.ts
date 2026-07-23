import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Contact from "@/models/secondpage/contact";

// ✅ GET by ID
export async function GET(req: NextRequest, context: any) {
  await ensureDb();
  const id = await context.params.id;
  try {
    const contact = await Contact.findById(id);
    if (!contact) {
      return NextResponse.json({ error: "Contact not found" }, { status: 404 });
    }
    return NextResponse.json({ data: contact }, { status: 200 });
  } catch (error: any) {
    console.error("Error fetching contact:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// ✅ UPDATE (Edit)
export async function PATCH(req: NextRequest, context: any) {
  await ensureDb();
  try {
    const body = await req.json();
    const id = await context.params.id;
    const updated = await Contact.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return NextResponse.json({ error: "Contact not found" }, { status: 404 });
    }
    return NextResponse.json(
      { message: "Contact updated successfully", data: updated },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error updating contact:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// ✅ DELETE
export async function DELETE(req: NextRequest, context: any) {
  await ensureDb();
  const id = await context.params.id;
  try {
    const deleted = await Contact.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Contact not found" }, { status: 404 });
    }
    return NextResponse.json(
      { message: "✅Contact deleted successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error deleting contact:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// SEARCH
export async function POST(req: NextRequest, context: any) {
  await ensureDb();

  try {
    const query = await context.params.id;
    let contacts;
    if (query) {
      contacts = await Contact.find({
        $or: [
          { name: { $regex: query, $options: "i" } },
          { email: { $regex: query, $options: "i" } },
          { course: { $regex: query, $options: "i" } },
        ],
      });
    } else {
      contacts = await Contact.find({});
    }

    return NextResponse.json({ data: contacts });
  } catch (err) {
    console.error("Search error:", err);
    return NextResponse.json(
      { error: "Failed to search FAQs" },
      { status: 400 }
    );
  }
}
