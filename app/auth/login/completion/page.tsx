'use client'
import DatePicker, { DateObject } from "react-multi-date-picker"
import persianFa from 'react-date-object/locales/persian_fa'
import persian from 'react-date-object/calendars/persian'
import { useRef, useState } from "react"
import { ArrowPathIcon } from "@heroicons/react/24/outline"
import {useRouter} from "next/navigation"

export default function LoginCompletion(){
    const [bdate, setBdate] = useState<DateObject | null>(null)
    const [loading, setLoading] = useState(false);
    const Router=useRouter()
    const fnameRef = useRef<HTMLInputElement>(null);
    const lnameRef = useRef<HTMLInputElement>(null);
    const eduRef = useRef<HTMLSelectElement>(null);
    const addressRef = useRef<HTMLTextAreaElement>(null);

    const submitHandle = async(e:  React.SyntheticEvent)=>{
        e.preventDefault();
        setLoading(true)

        const fname = fnameRef.current?.value
        const lname = lnameRef.current?.value
        const edu = eduRef.current?.value
        const address = addressRef.current?.value

        const nowDate = new DateObject().setCalendar(persian).setLocale(persianFa).setDate(new Date())
        const bDate = bdate ? [bdate.day, bdate.month.number, bdate.year] : [nowDate.day, nowDate.month.number, nowDate.year]
        const newData = {
            firstName:fname,
            lastName:lname,
            education:edu,
            address:address,
            birthDay:bDate[0],
            birthMonth:bDate[1],
            birthYear:bDate[2],
        }

        try {
        const response = await fetch('/api/auth/updateSession',{
            method: 'POST',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newData)
        })

        if (!response.ok) throw new Error('Failed to update session');

        await response.json();

        if (response.ok) { 
            Router.push('/dashboard')
        }

        } catch (error) {
            console.error('Error updating session:', error);
            setLoading(false)
        }

    }

    return(<>
    <div className="items-center font-bold text-lg justify-center h-screen flex">
        <form onSubmit={submitHandle} className="flex rounded-2xl shadow-md p-4 py-10 accent-sky-200 flex-col gap-4 items-center md:items-start mx-4 h-fit w-fit">
            <h1 className="text-3xl text-center border-b-4 pb-2 border-gray-700 shadow-sm">تکمیل اطلاعات</h1>
        <input ref={fnameRef} className="bg-sky-50 p-2 rounded-2xl" name="fname" required placeholder="نام"/>
        <input ref={lnameRef} className="bg-sky-50 p-2 rounded-2xl" name="lname" required placeholder="نام خانوادگی"/>
        <h2 className="text-md text-yellow-600 mt-16">فیلد های زیر را می توانید بعدا پر کنید<br/>برای ثبت نام کلاس ها استفاده میشوند</h2>
        <label className="flex gap-2 flex-wrap justify-center">تاریخ تولد: 
        <DatePicker
        className="bg-sky-50 p-2 rounded-2xl"
        calendar={persian}
        locale={persianFa}
        onChange={(date)=>{setBdate(date?.isValid?date:null);}}
        /></label>
        <label>میزان تحصیلات: <select ref={eduRef} className="bg-sky-50 p-2 rounded-2xl" name="edu">
            <option value="0">زیر دیپلم</option>
            <option value="1">دیپلم</option>
            <option value="2">فوق دیپلم</option>
            <option value="3">لیسانس</option>
            <option value="4">فوق لیسانس</option>
            <option value="5">دکتری</option>
            <option value="6">پسا دکتری</option>
        </select></label>
        <label>آدرس: <textarea ref={addressRef} className="bg-sky-50 resize-none p-2 rounded-2xl"/></label>
        <button className="button shadow-sm mx-auto" type="submit">ذخیره</button>
    </form></div>
    <div style={{opacity:loading?'100%':'0%',pointerEvents:!loading?'none':'inherit'}} className="duration-500 absolute w-full h-full top-0 right-0 bg-slate-400 bg-opacity-50 flex justify-center items-center"><ArrowPathIcon className="size-16 animate-spin"/></div>
    </>)
}