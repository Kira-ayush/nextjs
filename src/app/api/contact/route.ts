import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  console.log("Contact form submitted:", body);

  // Here you could save to DB, send email, etc.
  return NextResponse.json({ success: true });
}
