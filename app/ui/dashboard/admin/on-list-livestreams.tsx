import supabase from "@/app/lib/supabaseClient";
import { ViewfinderCircleIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

export default async function OnListTranslations() {
    try{

    const {data, error} = await supabase
                        .from('courses')
                        .select('*')
                        .eq('is_live', true)
                        .single();
    if (error) throw error

    return(<>{data && data.length!==0?
        <div className="shadow-md border-gray-200 bg-emerald-50 rounded-2xl py-2 border-4 overflow-clip w-fit flex flex-col gap-5 items-center h-fit">
            <h1 className="text-2xl md:text-3xl font-bold flex gap-2 items-end px-2 md:px-10"><ViewfinderCircleIcon className="text-red-600 size-10"/>شما پخش زنده فعال دارید!<ViewfinderCircleIcon className="text-red-600 size-10"/></h1>
            <Link target="_blank" href={`https://meet.jit.si/${data.username_live}`} className="text-gray-500 text-2xl hover:cursor-pointer">برای ورود کلیک کنید!</Link>
        </div>:
        <div className="shadow-md border-gray-200 bg-gray-50 rounded-2xl py-2 border-4 overflow-clip w-fit flex flex-col gap-5 items-center h-fit">
            <h1 className="text-2xl md:text-3xl font-bold flex gap-2 items-end px-2 md:px-10"><ViewfinderCircleIcon className="text-gray-500 size-10"/>شما پخش زنده فعال ندارید!<ViewfinderCircleIcon className="text-gray-500 size-10"/></h1>
            <Link target="_blank" href='/dashboard/courses' className="text-gray-500 text-2xl hover:cursor-pointer">برای شروع کلیک کنید!</Link>
        </div>}</>)
    
    }catch(error){
        console.error(error)
    }
}