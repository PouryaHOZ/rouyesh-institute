'use client'

import { classLangs } from "@/app/lib/definitions";
import supabase from "@/app/lib/supabaseClient";
import { nanoid } from "nanoid";
import { useRouter } from "next/navigation";
import { useRef } from "react";

export default function Form(){
    const titleRef = useRef<HTMLInputElement>(null);
    const detailsRef = useRef<HTMLInputElement>(null);
    const languageRef = useRef<HTMLSelectElement>(null);
    const isOnlineRef = useRef<HTMLInputElement>(null);
    const Router = useRouter();
    const formHandle = async(e:React.FormEvent)=>{
        try{
        e.preventDefault()
        const newRow = {
            course_id:nanoid(),
            title:titleRef.current?.value,
            details:detailsRef.current?.value,
            language:languageRef.current?.value,
            is_online:isOnlineRef.current?.checked,
        }
        const error = (await supabase.from('courses').insert(newRow)).error
        if (error) throw error
        Router.push('')
        }catch(e){console.error(e)}
    }
    return(<form onSubmit={formHandle} className="flex flex-col gap-5 mx-auto bg-rose-50">
        <label>نام کلاس: <input ref={titleRef} required className="bg-white border-4 border-rose-400 rounded-2xl px-4 shadow-md hover:bg-rose-50 focus:ring focus:ring-rose-300" type="text" /></label>
        <label>توضیحات: <input ref={detailsRef} required className="bg-white border-4 border-rose-400 rounded-2xl px-4 shadow-md hover:bg-rose-50 focus:ring focus:ring-rose-300" type="text" /></label>
        <label>زبان: <select ref={languageRef} required className="bg-white border-4 border-rose-400 rounded-2xl px-4 shadow-md hover:bg-rose-50 focus:ring focus:ring-rose-300">{classLangs.map((e,i)=>{return(<option key={"lang-"+i} value={i}>{e}</option>)})}</select></label>
        <label>آنلاین <input ref={isOnlineRef} type="checkbox"/></label>
        <button type="submit" className="bg-rose-400 text-white rounded-2xl px-4 shadow-md hover:bg-rose-500">افزودن</button>
        </form>)
}