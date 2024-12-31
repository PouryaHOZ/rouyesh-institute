'use client'

import { classLangs } from "@/app/lib/definitions";
import supabase from "@/app/lib/supabaseClient";
import { nanoid } from "nanoid";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import persian from "react-date-object/calendars/persian";
import DatePicker, { DateObject } from "react-multi-date-picker";
import persianFa from 'react-date-object/locales/persian_fa'
import AnalogTimePicker from "react-multi-date-picker/plugins/analog_time_picker";

export default function Form({teachers}:{teachers:any[]|null}){
    const titleRef = useRef<HTMLInputElement>(null);
    const detailsRef = useRef<HTMLInputElement>(null);
    const languageRef = useRef<HTMLSelectElement>(null);
    const isOnlineRef = useRef<HTMLInputElement>(null);
    const [gender, setGender] = useState(0)
    const [startTime,setStartTime] = useState<DateObject | null>(null)
    const [finishDate,setFinishDate] = useState<DateObject | null>(null)
    const [teacher, setTeacher] = useState(teachers?.[0]?.id)
    const Router = useRouter();
    
    const formHandle = async(e:React.FormEvent)=>{
        try{
        e.preventDefault()
        //Safety first!
        if (!titleRef.current?.value) throw 'لطفا نام کلاس را وارد کنید'
        if (!detailsRef.current?.value) throw 'لطفا توضیحات کلاس را وارد کنید'
        if (!languageRef.current?.value) throw 'لطفا زبان کلاس را انتخاب کنید'
        if (!startTime) throw 'لطفا ساعت شروع کلاس را وارد کنید'
        if (!finishDate) throw 'لطفا ساعت پایان کلاس را وارد کنید'
        if (!teacher) throw 'لطفا استاد را انتخاب کنید'
        if (finishDate <= startTime) throw 'ساعت پایان کلاس باید بعد از ساعت شروع باشد'

        const newRow = {
            course_id:nanoid(),
            title:titleRef.current?.value,
            details:detailsRef.current?.value,
            language:languageRef.current?.value,
            gender:gender,
            teacher_id:teacher,
            start_time:`${startTime?.hour}:${startTime?.minute}:${startTime?.second}`,
            finish_time:`${finishDate?.hour}:${finishDate?.minute}:${finishDate?.second}`,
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
        <label className="flex gap-2">جنسیت:   <label>دختر <input defaultChecked onClick={()=>setGender(0)} type="radio" name="gender" value="girl"/></label>
                        <label>پسر <input onClick={()=>setGender(1)} type="radio" name="gender" value="boy"/></label>
        </label>
        <label>بازه ساعت کلاس: از: <DatePicker
        calendar={persian}
        locale={persianFa}
        disableDayPicker
        format="HH:mm:ss"
        plugins={[
            <AnalogTimePicker/>
        ]}
        onChange={(date)=>{setStartTime(date?.isValid?date:null)}}
        /> تا: <DatePicker
        calendar={persian}
        locale={persianFa}
        disableDayPicker
        format="HH:mm:ss"
        plugins={[
            <AnalogTimePicker/>
        ]}
        onChange={(date)=>{setFinishDate(date?.isValid?date:null)}}
        /></label>
        <label>استاد: <select
                            className="bg-white border-4 border-rose-400 rounded-2xl px-4 shadow-md hover:bg-rose-50 focus:ring focus:ring-rose-300"
                            onChange={(e)=>setTeacher(e.target.value)}>
            {teachers?.map((e,i)=>{return(<option key={"teacher-"+i} value={e.id}>{e.firstName + ' ' + e.lastName}</option>)})}
        </select></label>
        <label>آنلاین <input ref={isOnlineRef} type="checkbox"/></label>
        <button type="submit" className="bg-rose-400 text-white rounded-2xl px-4 shadow-md hover:bg-rose-500">افزودن</button>
        </form>)
}