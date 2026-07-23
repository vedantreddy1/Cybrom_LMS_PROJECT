import { ensureDb } from "@/lib/api/db";
import Skill from "@/models/CoursedetailsSchemas/Skill";
import MediaAsset from "@/models/MasterModels/MediaAsset";

import { NextRequest, NextResponse } from "next/server";

export async function GET (){
    try {
        await ensureDb();
        const Skills = await Skill.find()
          .populate("mediaAssetId")
          .sort({ createdAt: -1 })
          .lean();
        return NextResponse.json(Skills);
    } catch (error) {
        return NextResponse.json(
          { message: "Failed to fetch the Skills" },
          { status: 500 },
        );
    }
}


export async function POST(req:NextRequest){
  try {
    await ensureDb();
    const body = await req.json();
const media = await MediaAsset.findById(body.mediaAssetId);
const existSkill = await Skill.findOne({name:body.name,slug:body.slug});
if(existSkill){
   return NextResponse.json(
     { message: "This skill already exist !" },
     { status: 400 },
   );
}
    const Skills = await Skill.create({
      name: body.name,
      slug: body.slug,
      icon: body.icon,
      mediaAssetId: body.mediaAssetId,
      category: body.category,
      isActive: body.isActive,
    });
    return NextResponse.json(Skills, { status: 201 });
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        message: error.message || "Failed to create Skills",
      },
      { status: 500 },
    );
  }
}