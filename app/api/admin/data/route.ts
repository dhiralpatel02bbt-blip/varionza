import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET(request: NextRequest) {
  if(request.cookies.get("varionza_admin")?.value!=="authenticated") return NextResponse.json({error:"Unauthorized"}, {status:401});
  const contacts=db.prepare("SELECT * FROM contact_requests ORDER BY created_at DESC").all();
  const features=db.prepare("SELECT * FROM feature_requests ORDER BY created_at DESC").all();
  const tickets=db.prepare("SELECT * FROM support_tickets ORDER BY created_at DESC").all();
  const subscribers=db.prepare("SELECT * FROM newsletter_subscribers ORDER BY created_at DESC").all();
  return NextResponse.json({contacts,features,tickets,subscribers});
}
