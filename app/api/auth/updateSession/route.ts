import { NextResponse } from 'next/server';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";
import supabase from '@/app/lib/supabaseClient';
import { cookies } from 'next/headers';

export async function POST(request: Request){
    const session = await getServerSession(authOptions);
    if(session){
    const userId = session?.user?.id

    const newData = await request.json()

    const error = (await supabase
    .from('users')
    .update(newData)
    .eq('id',userId)).error;

    const {data:userData, error:userDataError} = await supabase
    .from('users')
    .select('*')
    .eq('id',userId)
    .single();
    
    if (error || userDataError) {
        return NextResponse.redirect(new URL('/auth/login', request.url))
    }
    
    (await cookies()).set("user",
        JSON.stringify({firstName:userData.firstName, lastName:userData.lastName, role:userData.role}),
        {
          path:'/',
          maxAge: session.user.rememberMe?Number(new Date(Date.now() + 30 * 24 * 60 * 60)):Number(60*60*24),
        });

    return NextResponse.json(session)
    }

}