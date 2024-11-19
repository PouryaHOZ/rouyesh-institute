import { translateLangs, translateTypes } from "@/app/lib/definitions";
import supabase from "@/app/lib/supabaseClient";

export default async function OnListTranslations() {
    try{
    const {data, error} = await supabase.from('translationReq').select('*, users(*)').order('created_at', { ascending: false }).eq('flag','2')
    if (error) throw error

    return(<div className="flex flex-col border-4 overflow-auto h-96 bg-gray-100 w-fit rounded-3xl text-lg mr-20 border-slate-300">
        <h2 className="font-bold text-2xl text-center border-b-4 py-2 shadow-sm bg-sky-100">ترجمه های در صف</h2>
        {data && data.map((e,i) => 
        <div key={'translation-on-list-item-'+i} className='flex gap-4 bg-white py-2 px-3 border-y-2 border-slate-100'><p>{e.users.firstName} {e.users.lastName}</p><p>{translateTypes[e.translateType]}</p><p>{translateLangs[e.translateFrom]} به {translateLangs[e.translateTo]}</p></div>
    )}</div>)
    
    }catch(error){
        console.error(error)
    }
}