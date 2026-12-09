import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const type = body.type;
    if (!type) return NextResponse.json({ error: "Submission type is required." }, { status: 400 });

    if (type === "contact") {
      if (!body.name || !body.email || !body.message) return NextResponse.json({ error: "Required fields are missing." }, { status: 400 });
      if (!/^\S+@\S+\.\S+$/.test(body.email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
      db.prepare("INSERT INTO contact_requests (name,email,subject,inquiry_type,store_url,message) VALUES (?,?,?,?,?,?)").run(body.name,body.email,body.subject||"",body.inquiryType||"",body.storeUrl||"",body.message);
    } else if (type === "feature") {
      if (!body.name || !body.email || !body.featureTitle || !body.description) return NextResponse.json({ error: "Required fields are missing." }, { status: 400 });
      const requestId = `VZ-${Date.now().toString().slice(-8)}`;
      db.prepare("INSERT INTO feature_requests (request_id,name,email,store_url,feature_title,category,description,problem,benefit) VALUES (?,?,?,?,?,?,?,?,?)").run(requestId,body.name,body.email,body.storeUrl||"",body.featureTitle,body.category||"",body.description,body.problem||"",body.benefit||"");
      return NextResponse.json({ success: true, requestId });
    } else if (type === "support") {
      if (!body.name || !body.email || !body.subject || !body.description) return NextResponse.json({ error: "Required fields are missing." }, { status: 400 });
      db.prepare("INSERT INTO support_tickets (name,email,store_url,category,priority,subject,description) VALUES (?,?,?,?,?,?,?)").run(body.name,body.email,body.storeUrl||"",body.category||"",body.priority||"Normal",body.subject,body.description);
    } else if (type === "newsletter") {
      if (!/^\S+@\S+\.\S+$/.test(body.email||"")) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
      db.prepare("INSERT OR IGNORE INTO newsletter_subscribers (email) VALUES (?)").run(body.email);
    } else {
      return NextResponse.json({ error: "Unknown submission type." }, { status: 400 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "We could not save your submission. Please try again." }, { status: 500 });
  }
}
