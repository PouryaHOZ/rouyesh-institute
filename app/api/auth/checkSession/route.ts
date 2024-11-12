// app/api/auth/checkSession/route.ts
import { NextResponse } from 'next/server';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.name) {
    return NextResponse.redirect('http://localhost:3000/auth/login');
  }
  return NextResponse.json({ username: session.user.name });
}
