import { NextRequest, NextResponse } from "next/server";
import { ensureDb } from "@/lib/api/db";
import Program from "@/models/Program";

export async function POST(_req: NextRequest, context: any) {
  try {
    await ensureDb();
    const { id: programId } = await context.params;
    // const { id, title, urlslug, description } = await _req.json();

   

    // if (!title || !urlslug) {
    //   return NextResponse.json({ error: "Title and URL slug are required" }, { status: 400 });
    // }

    // const program = await Program.findById(programId);
    // if (!program) {
     
    //   return NextResponse.json({ error: "Program not found" }, { status: 404 });
    // }



    // // Check if updating or creating
    // const stIndex = program.shorttermprograms.findIndex(
    //   (st: any) => st._id.toString() === id
    // );

    // // Duplicate check (excluding current program if updating)
    // const duplicate = program.shorttermprograms.some(
    //   (st: any, i: number) => st.urlslug === urlslug && i !== stIndex
    // );
    // if (duplicate) {
      
    //   return NextResponse.json({ error: "URL slug already exists" }, { status: 400 });
    // }

    // if (stIndex !== -1) {
    

    //   // Update existing short-term program
    //   program.shorttermprograms[stIndex].title = title;
    //   program.shorttermprograms[stIndex].urlslug = urlslug;
    //   program.shorttermprograms[stIndex].description = description;
    //   program.shorttermprograms[stIndex].slug = title.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");

      
    // } else {
    //   // Create new short-term program
    //   const newProgram = {
    //     title,
    //     slug: title.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]+/g, ""),
    //     urlslug,
    //     description,
    //   };
    //   program.shorttermprograms.push(newProgram);

      
    // }

 
    // await program.save();
    

    // // Return updated list
    // const allShortTerms = program.shorttermprograms.map((st: any) => ({
    //   id: st._id.toString(),
    //   title: st.title,
    //   urlslug: st.urlslug,
    //   slug: st.slug,
    //   description: st.description,
    //   programId: program._id.toString(),
    // }));
    const {
      id,
      title,
      urlslug,
      description,
      subprogramSlug,
    } = await _req.json();

    if (!title || !urlslug || !subprogramSlug) {
      return NextResponse.json(
        { error: "Title, URL slug and subprogram are required" },
        { status: 400 }
      );
    }

    const program = await Program.findById(programId);

    if (!program) {
      return NextResponse.json(
        { error: "Program not found" },
        { status: 404 }
      );
    }

    const subprogram = program.subprograms.find(
      (sub: any) => sub.slug === subprogramSlug
    );

    if (!subprogram) {
      return NextResponse.json(
        { error: "Subprogram not found" },
        { status: 404 }
      );
    }

    // Find existing short-term program
    const stIndex = subprogram.shorttermprograms.findIndex(
      (st: any) => st._id.toString() === id
    );

    // Duplicate URL slug inside THIS subprogram
    const duplicate = subprogram.shorttermprograms.some(
      (st: any, i: number) =>
        st.urlslug === urlslug && i !== stIndex
    );

    if (duplicate) {
      return NextResponse.json(
        { error: "URL slug already exists in this subprogram" },
        { status: 400 }
      );
    }

    const slug = title
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");

    if (stIndex !== -1) {
      // UPDATE
      subprogram.shorttermprograms[stIndex].title = title;
      subprogram.shorttermprograms[stIndex].urlslug = urlslug;
      subprogram.shorttermprograms[stIndex].description = description;
      subprogram.shorttermprograms[stIndex].slug = slug;
    } else {
      // CREATE
      subprogram.shorttermprograms.push({
        title,
        slug,
        urlslug,
        description,
      });
    }

    await program.save();
    const allShortTerms = program.subprograms.flatMap(
      (sub: any) =>
        sub.shorttermprograms.map((st: any) => ({
          id: st._id.toString(),
          title: st.title,
          urlslug: st.urlslug,
          slug: st.slug,
          description: st.description,
          programId: program._id.toString(),
          subprogramSlug: sub.slug,
          subprogramTitle: sub.title,
        }))
    );

    return NextResponse.json({
      message: stIndex !== -1
        ? "Updated successfully"
        : "Added successfully",
      shortTerms: allShortTerms,
    });

    // return NextResponse.json({ message: stIndex !== -1 ? "Updated successfully" : "Added successfully", shortTerms: allShortTerms });
  } catch (err) {
    console.error("❌ Error in Short-Term Program API:", err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
