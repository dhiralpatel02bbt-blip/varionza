import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { password } = await request.json();
  const configured = process.env.ADMIN_PASSWORD;
  if (!configured || password !== configured) return NextResponse.json({ error:"Invalid credentials." },{status:401});
  const response = NextResponse.json({ success:true });
  response.cookies.set("varionza_admin","authenticated",{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",path:"/",maxAge:60*60*8});
  return response;
}
