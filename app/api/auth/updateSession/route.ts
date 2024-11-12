import { NextResponse } from 'next/server';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";
import supabase from '@/app/lib/supabaseClient';

export async function POST(request: Request){
    const session = await getServerSession(authOptions);
    const userId = session?.user?.id

    const newData = await request.json()

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { data, error } = await supabase
    .from('users')
    .update(newData)
    .eq('id',userId);

    session!.user = {...session!.user,...newData}
    
    console.log(session)
    if (error) {
        return NextResponse.redirect(new URL('/auth/login', request.url))
    }

    return NextResponse.json(session)

}