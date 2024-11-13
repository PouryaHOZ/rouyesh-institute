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

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { data, error } = await supabase
    .from('users')
    .update(newData)
    .eq('id',userId);

    session.user = {...session.user,...newData}
    
    if (error) {
        return NextResponse.redirect(new URL('/auth/login', request.url))
    }
    
    (await cookies()).set("user",
        JSON.stringify({firstName:session.user.firstName, lastName:session.user.lastName}),
        {
          path:'/',
          maxAge: session.user.rememberMe?Number(new Date(Date.now() + 30 * 24 * 60 * 60)):Number(60*60*24),
        });

    return NextResponse.json(session)
    }

}