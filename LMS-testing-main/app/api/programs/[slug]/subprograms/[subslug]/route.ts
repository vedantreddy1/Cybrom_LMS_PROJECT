import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Program from "@/models/Program";

export async function GET(_req: NextRequest, context: any) {
  await ensureDb();

  const { slug, subslug } = await context.params;

  try {
    const program = await Program.findOne({ slug });

    const sub = program?.subprograms?.find((s: any) => s.slug === subslug);

    return NextResponse.json(sub || {});
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
