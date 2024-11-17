import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";
import { flagsToClassName, flagsToString, translateLangs, translateTypes } from "@/app/lib/definitions";
import supabase from "@/app/lib/supabaseClient";
import { getServerSession } from "next-auth/next";
import { DateObject } from "react-multi-date-picker";
import persianFa from 'react-date-object/locales/persian_fa'
import persian from 'react-date-object/calendars/persian'



export async function Requests(){
    const session = await getServerSession(authOptions)
    
    const getRequests = async()=>{
        try{
        if(session){
        const {data, error} = await supabase
    .from('translationReq')
    .select('*')
    .eq('userId',session?session.user.id:'')
    .order('created_at', { ascending: false });

    if (error) throw error
    return data
        } else throw 'Session not found'
        }catch(error){
            console.error(error)
        }
    }

    const requests = await getRequests()

    return(<div className="flex flex-wrap justify-center lg:justify-normal gap-10">{requests?requests.map((e,i)=>{
        const date = new DateObject(new Date(e.created_at).getTime()).setLocale(persianFa).setCalendar(persian).format('YYYY/MM/DD HH:mm:ss')
        return (<div key={"translation-request-item-"+i} className={flagsToClassName[e.flag] + ' border-4 p-3 rounded-2xl'}>
            <h2 className="text-lg float-left">{flagsToString[e.flag]}</h2>
            <h1 className="text-2xl my-2">{translateTypes[e.translateType]}</h1>
            <h2 className="text-md mb-4 text-gray-600">ترجمه از: <span className="border-4 border-slate-600 bg-white px-1 rounded-lg">{translateLangs[e.translateFrom]}</span> به <span className="border-4 border-slate-600 bg-white px-1 rounded-lg">{translateLangs[e.translateTo]}</span></h2>
            <h2 className="text-md mb-3 text-gray-600">تاریخ درخواست: {date}</h2>
            <h2 className="text-md text-gray-600">توضیحات شما: {e.translateDescription}</h2>
        </div>)
    }):<h1 className="text-xl sm:text-3xl md:text-4xl text-gray-300">تا به حال درخواستی برای ترجمه نداده اید</h1>}</div>)
}



/*
<div className="flex flex-wrap gap-2">{translationRequests.map((e,i)=>{
                    return (<div key={"translation-request-item-"+i} className={statusNumbertoClass(e.status) + ' border-4 p-3 rounded-2xl'}>
                        <h1 className="text-2xl">{e.title}</h1>
                        <h2 className="text-lg">{statusNumbertoString(e.status)}</h2>
                    </div>)
                })}</div>
*/