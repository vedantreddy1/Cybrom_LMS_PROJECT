import { ensureDb } from "@/lib/api/db";
import HomepageContent from '@/models/homepageContent';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  try {

    
    await ensureDb();
   

    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug");
   

    let data;

    if (slug) {
     
      data = await HomepageContent.findOne({ slug }).sort({ createdAt: -1 });
    } else {
      
      data = await HomepageContent.find().sort({ createdAt: -1 });
    }

   
    return NextResponse.json(data);
  } catch (error: any) {

    return NextResponse.json(
      { error: "Failed to fetch homepage content" },  
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
   

    await ensureDb();
 

    const body = await req.json();
  

    const updated = await HomepageContent.findOneAndUpdate(
      { slug: body.slug },        
      body,                        
      { new: true, upsert: true }  
    );

    
    return NextResponse.json(updated);
  } catch (error: any) {
    console.error("❌ Error in homepage-content API [POST]:", error);
    return NextResponse.json(
      { error: "Failed to update homepage content" },
      { status: 500 }
    );
  }
}
