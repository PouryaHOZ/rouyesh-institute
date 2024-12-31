'use client'
import supabase from "@/app/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import Popup from "../../popup";
import { classLangs, courseData } from "@/app/lib/definitions";
import DatePicker, { DateObject } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persianFa from 'react-date-object/locales/persian_fa'
import AnalogTimePicker from "react-multi-date-picker/plugins/analog_time_picker";
import { getProfileImageLink, updateCourseData } from "@/app/lib/actions";
import { showSuccessPopup } from "@/app/utils/consoleErrorOverride";
import { AcademicCapIcon, BuildingOfficeIcon, ClockIcon, GlobeAltIcon, InformationCircleIcon, LanguageIcon } from "@heroicons/react/24/outline";

export default function CourseElement({e, teacherProfileImage, teacherData, teachers}:{e:any, teacherProfileImage:string | null, teacherData:{firstName:string,lastName:string} | null, teachers:any[] | null}){
    const [removePopup, setRemovePopup] = useState(false);
    const [propertiesPopup, setPropertiesPopup] = useState(false);
    const [courseData, setCourseData] = useState<courseData>({
        title:e.title,
        details:e.details,
        language:e.language||0,
        gender:e.gender||0,
        teacher_id:e.teacher_id,
        start_time:e.start_time||"00:00:00",
        finish_time:e.finish_time||"00:00:01",
        is_online:e.is_online||0,
        course_id:e.course_id,
        created_at:e.created_at,
        is_live:e.is_live||0,
        username_live:e.username_live,
    })
    const Router = useRouter();

    const removeHandle = async(id:number)=>{
        try{
        setRemovePopup(false);
        const error = (await supabase.from('courses').delete().eq('course_id',id)).error
        if (error) throw error
        Router.push('')
        } catch(e) {console.error(e)}
    }
    const formHandle = (e:React.FormEvent)=>{
        try{
            e.preventDefault();
            if (!courseData.title) throw 'لطفا نام کلاس را وارد کنید';
            if (!courseData.details) throw 'لطفا توضیحات کلاس را وارد کنید';
            if (courseData.language === null) throw 'لطفا زبان کلاس را انتخاب کنید';
            if (!courseData.start_time) throw 'لطفا ساعت شروع کلاس را وارد کنید';
            if (!courseData.finish_time) throw 'لطفا ساعت پایان کلاس را وارد کنید';
            if (courseData.finish_time <= courseData.start_time) throw 'ساعت پایان کلاس باید بعد از ساعت شروع باشد';
            if (!courseData.teacher_id) throw 'لطفا استاد را انتخاب کنید';
            updateCourseData(courseData);
            setPropertiesPopup(false);
            showSuccessPopup('با موفقیت ذخیره شد!');
            Router.push('');
        } catch(error){console.error(error)}
    }
    return <><div className="flex flex-col items-center"><div  onClick={()=>{setPropertiesPopup(true)}} className={"flex flex-col hover:bg-red-100 hover:border-red-500 hover:cursor-pointer duration-500 items-center overflow-clip px-2 py-2 gap-2 w-96 rounded-2xl shadow-md font-bold border-4 "+(e.is_online?" bg-gradient-to-tl from-cyan-100 to-blue-100 border-cyan-300":" bg-gradient-to-tl from-orange-100 to-yellow-100 border-orange-300")}>
                <div className="w-full">
                <p className="text-sm opacity-50 relative flex gap-1 items-center">{e.is_online?<GlobeAltIcon className="size-6"/>:<BuildingOfficeIcon className="size-6"/>}{e.is_online?"آنلاین":"حضوری"}</p>
                <h1 className="text-4xl font-bold text-center">{e.title}</h1></div>
                
                <h2 className="text-lg text-indigo-500 font-bold flex gap-1 items-center"><LanguageIcon className="size-6"/>زبان: <span className="font-normal">{classLangs[e.language]}</span></h2>
                <Image src={"/img/165536352_134450888613996_2492544391835931474_n2.jpg?t="+Date.now()} alt="" style={{objectFit:"cover"}} className="shadow-lg size-24 rounded-full" width="2000" height="2000"/>
                <h2 className="text-lg text-emerald-700 font-bold flex gap-1 items-center"><AcademicCapIcon className="size-6"/> استاد: <span className="font-normal">{teacherData?.firstName} {teacherData?.lastName}</span></h2>
                <h2 className="text-lg text-cyan-700 font-bold flex gap-1 items-center"><ClockIcon className="size-6"/>ساعت: <span className="font-normal border-2 border-slate-500 rounded-2xl p-1 bg-slate-50 flex items-center"><ClockIcon className="size-4"/>{e.start_time}</span> تا <span className="font-normal border-2 border-slate-500 rounded-2xl p-1 bg-slate-50 flex items-center "><ClockIcon className="size-4"/>{e.finish_time}</span></h2>
                <h2 className="text-md text-slate-500 font-bold flex gap-1 items-start"><InformationCircleIcon className="size-6"/>توضیحات: <span className="font-normal">{e.details}</span></h2>
                
                </div>
                <h2 className={"text-2xl font-bold border-4 shadow-md h-fit w-48 text-center pt-2 relative rounded-[0rem_0rem_0.5rem_0.5rem] border-t-0 px-4 bg-gradient-to-tr to-slate-50 " + (!e.is_online? " border-orange-400 ":" border-cyan-400 ") + (e.gender===0?" text-pink-500 from-pink-200 ":" text-blue-500 from-teal-200")}>{e.gender===0?"دخترانه":"پسرانه"}</h2>
                </div>


            <Popup show={propertiesPopup} setShow={setPropertiesPopup} onCancel={()=>{}}>
                <div className="flex flex-col gap-5 items-center">
                <h1 className="font-bold text-3xl border-b-4 pb-2">ویرایش</h1>
                <form onSubmit={formHandle} className="flex flex-col gap-5 items-start">
                <label>نام دوره: <input onChange={(e)=>{setCourseData(value=>({...value,title:e.target.value}))}}
                                        type="text" value={courseData.title} className="border-2 text-center border-slate-500 rounded-2xl p-1 bg-slate-50"/></label>
                <label>جنسیت: <select   onChange={(e)=>{setCourseData(value=>({...value,gender:parseInt(e.target.value)}))}}
                                        value={courseData.gender} className="border-2 text-center border-slate-500 rounded-2xl p-1 bg-slate-50">
                    <option value={0}>دخترانه</option>
                    <option value={1}>پسرانه</option>
                    </select></label>
                <label>زبان: <select onChange={(e)=>{setCourseData(value=>({...value,language:parseInt(e.target.value)}))}}
                                    value={courseData.language} className="border-2 text-center border-slate-500 rounded-2xl p-1 bg-slate-50">{classLangs.map((e,i)=>{return(<option key={"lang-"+i} value={i}>{e}</option>)})}</select></label>
                <label>بازه ساعت کلاس:<br/>از: <DatePicker
                    calendar={persian}
                    locale={persianFa}
                    disableDayPicker
                    format="HH:mm:ss"
                    plugins={[
                        <AnalogTimePicker/>
                    ]}
                    value={new DateObject().setHour(Number(courseData.start_time?.split(':')[0])).setMinute(Number(courseData.start_time?.split(':')[1])).setSecond(Number(courseData.start_time?.split(':')[2]))}
                    onChange={(date)=>{setCourseData(value=>({...value,start_time:`${date?.hour}:${date?.minute}:${date?.second}`}))}}
                    /><br/>تا: <DatePicker
                    calendar={persian}
                    locale={persianFa}
                    disableDayPicker
                    format="HH:mm:ss"
                    value={new DateObject().setHour(Number(courseData.finish_time?.split(':')[0])).setMinute(Number(courseData.finish_time?.split(':')[1])).setSecond(Number(courseData.finish_time?.split(':')[2]))}
                    plugins={[
                        <AnalogTimePicker/>
                    ]}
                    onChange={(date)=>{setCourseData(value=>({...value,finish_time:`${date?.hour}:${date?.minute}:${date?.second}`}))}}
                /></label>
                <label>توضیحات: <input  onChange={(e)=>{setCourseData(value=>({...value,details:e.target.value}))}}
                                        type="text" value={courseData.details} className="border-2 text-center border-slate-500 rounded-2xl p-1 bg-slate-50"/></label>
                <label>استاد: <select   onChange={(e)=>{setCourseData(value=>({...value,teacher_id:e.target.value}))}}
                            value={courseData.teacher_id}
                            className="border-2 text-center border-slate-500 rounded-2xl p-1 bg-slate-50">
                                {teachers?.map((e,i)=>{return(<option key={"teacher-"+i} value={e.id}>{e.firstName + ' ' + e.lastName}</option>)})}
                </select></label>
                <button className="font-bold mx-auto text-green-500"
                        type="submit">ثبت ویرایش</button>
                <button className="font-bold mx-auto text-red-500" onClick={()=>{setRemovePopup(true)}}>حذف دوره</button>
                </form>
                </div>
            </Popup>


            <Popup show={removePopup} setShow={setRemovePopup} onCancel={()=>{}}>
                <div className="text-md font-bold text-md">
                <p className="text-lg">آیا مطمئن هستید که میخواهید این کلاس را حذف کنید؟</p>
                <div className="flex flex-row-reverse gap-10 justify-center">
                <button className="font-bold text-red-500"onClick={()=>{removeHandle(e.course_id)}}>حذف</button>
                <button className="font-bold" onClick={()=>setRemovePopup(false)}>لغو</button></div>
            </div>
            </Popup></>
}