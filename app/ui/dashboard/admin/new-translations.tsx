import { translateLangs, translateTypes } from "@/app/lib/definitions";
import supabase from "@/app/lib/supabaseClient";

export default async function NewTranslations() {
    try{
    const {data, error} = await supabase.from('translationReq').select('*, users(*)').order('created_at', { ascending: false }).eq('flag','0')
    if (error) throw error

    return(<div className="flex flex-col w-full border-4 shadow-md overflow-auto items-center h-full bg-gray-50 rounded-3xl text-lg border-slate-200">
        <h2 className="font-bold text-2xl text-center border-b-4 w-full py-2 shadow-sm bg-sky-100">ترجمه های جدید!</h2>
        {data && data.length!==0? data.map((e,i) => 
        <div key={'translation-on-list-item-'+i} className='flex gap-4 bg-white py-2 px-3 border-y-2 border-slate-100'><p>{e.users.firstName} {e.users.lastName}</p><p>{translateTypes[e.translateType]}</p><p>{translateLangs[e.translateFrom]} به {translateLangs[e.translateTo]}</p></div>
    ):<p className="text-emerald-700 h-full flex items-center font-bold text-2xl md:text-3xl">هیچ ترجمه جدیدی وجود ندارد!</p>}</div>)
    
    }catch(error){
        console.error(error)
    }
}