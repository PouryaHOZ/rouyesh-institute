'use client'
import supabase from "@/app/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Popup from "../../popup";
import { classLangs } from "@/app/lib/definitions";

export default function CourseElement({e}:{e:any}){
    const [removePopup, setRemovePopup] = useState(false);
    const Router = useRouter();

    const removeHandle = async(id:number)=>{
        try{
        setRemovePopup(false);
        const error = (await supabase.from('courses').delete().eq('course_id',id)).error
        if (error) throw error
        Router.push('/dashboard/courses')
        } catch(e) {console.error(e)}
    }
    return <><div  onClick={()=>{setRemovePopup(true)}} className={"flex flex-col hover:bg-red-100 hover:border-red-500 hover:cursor-pointer duration-500 items-center gap-2 px-2 py-2 w-fit rounded-2xl shadow-md font-bold border-4 "+(e.is_online?" bg-cyan-100 border-cyan-300":" bg-orange-100 border-orange-300")}>
                <div className="flex gap-2 items-baseline"><h1 className="text-2xl">{e.title}</h1><p className="text-sm opacity-50">{e.is_online?"آنلاین":"حضوری"}</p></div>
                <h2 className="text-lg text-gray-500 font-bold">توضیحات: <span className="font-normal">{e.details}</span></h2>
                <h2 className="text-lg text-gray-500 font-bold">زبان: <span className="font-normal">{classLangs[e.language]}</span></h2></div>
            <Popup show={removePopup} setShow={setRemovePopup} onCancel={()=>{}}>
                <div className="text-md font-bold text-md">
                <p className="text-lg">آیا مطمئن هستید که میخواهید این کلاس را حذف کنید؟</p>
                <div className="flex flex-row-reverse gap-10 justify-center">
                <button className="font-bold text-red-500"onClick={()=>{removeHandle(e.course_id)}}>حذف</button>
                <button className="font-bold" onClick={()=>setRemovePopup(false)}>لغو</button></div>
            </div>
            </Popup></>
}