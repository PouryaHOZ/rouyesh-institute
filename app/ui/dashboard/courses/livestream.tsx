'use client'
import { classLangs } from "@/app/lib/definitions";
import supabase from "@/app/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { useState } from "react";
import CourseElement from "./livestream-course-element";
export default function Livestream({courseList}:{courseList:any[]|null}) {
    const [selectedClass, setSelectedClass] = useState(0);
    const Router = useRouter()
    const [username_live,setUsername_live] = useState('');
    const formHandle = async(e:React.FormEvent)=>{
        e.preventDefault();
        try {
            //Safety first!
        if (!selectedClass) throw 'لطفا کلاس را انتخاب کنید';
        if (courseList && courseList.find((e:any)=>e.course_id === selectedClass).is_live) throw 'این کلاس در حال پخش زنده است';
        if(!username_live) throw 'لطفا نام کاربری لایو را وارد کنید';
        if(username_live.includes(' ')) throw 'نام کاربری لایو نباید فاصله داشته باشد';
        courseList?.map((e)=>{if (e.is_live) throw "بیشتر از یک کلاس نمی توانید پخش زنده همزمان انجام بدهمید"})
            //Updating row
        const update = {is_live:true, username_live:username_live}
        const error = (await supabase.from('courses').update(update).eq('course_id',selectedClass)).error;
        Router.push('')
        if(error) throw error
        } catch(e) {console.error(e)}
    }
    return(<div className="flex flex-col gap-5 bg-rose-50">
        <h1 className="text-3xl font-bold mr-3 border-b-4 w-fit border-b-gray-700">پخش زنده</h1>
        <p>لیست پخش زنده های فعال:</p>
        <div className="flex flex-wrap gap-5">{courseList && courseList.map((e,i)=>{
            if (e.is_live){
                return <CourseElement e={e} key={"course-box-"+i}/>
            }
        })}</div>
        <form onSubmit={formHandle} className="flex flex-col gap-5"><label>نام کاربری لایو (به انگلیسی و با "_" بجای فاصله): <input onChange={(e)=>setUsername_live(e.target.value)} required name="username_live" className="bg-white border-4 border-rose-400 rounded-2xl px-4 shadow-md hover:bg-rose-50 focus:ring focus:ring-rose-300" type="text" /></label>
        <label className="flex gap-2">کلاس مورد نظر را انتخاب کنید: <div className="flex flex-wrap gap-5">{courseList && courseList.map((e,i)=>e.is_online &&<div key={"class-"+i} onClick={()=>{selectedClass === e.course_id ? setSelectedClass(0) : setSelectedClass(e.course_id);}} className={"hover:cursor-pointer border-4 border-rose-400 hover:text-black rounded-2xl px-4 shadow-md hover:bg-rose-50  w-fit " + (selectedClass === e.course_id ? " bg-rose-500 ring ring-rose-300 text-white" : " bg-white")}>{e.title} | {classLangs[e.language]}</div>)}</div></label>
        <button type="submit" className="bg-rose-400 text-white rounded-2xl px-4 shadow-md hover:bg-rose-500">اضافه کردن</button>
        </form>
    </div>)
}