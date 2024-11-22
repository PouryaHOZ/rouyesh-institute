"use client"
import Image from "next/image"
import { LinkIcon, QueueListIcon, NoSymbolIcon, DocumentCheckIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useState } from "react";
import { getUser, translateLangs, translateTypes } from "@/app/lib/definitions";
import Popup from "@/app/ui/popup";
import { DateObject } from "react-multi-date-picker";
import persianFa from 'react-date-object/locales/persian_fa'
import persian from 'react-date-object/calendars/persian'
import supabase from "@/app/lib/supabaseClient";

async function flag(flag: number, reqId: string) {
    try {
      const { error } = await supabase
        .from('translationReq')
        .update({ flag: flag })
        .eq('reqId', reqId);
  
      if (error) throw error;
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  }

type translationRequest = {
    userId:string,
    translateType:number,
    translateFrom:number,
    translateTo:number,
    translateDescription:string,
    reqId:string,
    created_at:Date,
    flag:number,
    users: getUser,
}

const educationToText: { [key: number]: string } = {
    0:"زیر دیپلم",
    1: "دیپلم",
    2: "لیسانس",
    3: "فوق لیسانس",
    4: "دکتری",
    5: "فوق دکتری",
}

export default function Row({e,profileImageSrc,translateFileSrc}:{e:translationRequest,profileImageSrc:string,translateFileSrc:string}){

    const [showProfilePopup, setShowProfilePopup] = useState<boolean>(false);
    const [flagState, setFlagState] = useState(e.flag);

    return(<><tr>
        <td><Image onClick={()=>setShowProfilePopup(true)} className="hover:cursor-pointer shadow-md rounded-2xl" src={profileImageSrc} alt="" width="64" height="64"/>
        <Popup onCancel={()=>{}} show={showProfilePopup} setShow={setShowProfilePopup}>
            <div className="flex flex-row-reverse gap-2 items-center"><Image className="rounded-full size-32" src={profileImageSrc} alt="" width="128" height="128"/>
            <div className="flex flex-col gap-2"><h1 className="text-2xl font-bold">{e.users.firstName} {e.users.lastName}</h1>
            <h1 className="text-lg flex-wrap flex whitespace-normal">نقش: {e.users.role.join(', ')}</h1></div></div>
            <div className="flex gap-2 flex-col">
            <p>تحصیلات: {e.users.education?educationToText[Number(e.users.education)]:'تنظیم نشده'}</p>
            <p>شماره تلفن: {e.users.mobile}</p>
            <p>تاریخ ثبت نام: {new DateObject(new Date(e.users.created_at).getTime()).setLocale(persianFa).setCalendar(persian).format('YYYY/MM/DD HH:mm:ss')}</p>
            <p>ایمیل: {e.users.email || "تنظیم نشده"}</p>
            <p>تاریخ تولد: {`${e.users.birthYear}/${e.users.birthMonth}/${e.users.birthDay}` || "تنظیم نشده"}</p>
            <p>آدرس: {e.users.address || "تنظیم نشده"}</p></div>
        </Popup>
        </td>
        <td>{e.users.firstName} {e.users.lastName}</td>
        <td>{new DateObject(new Date(e.created_at).getTime()).setLocale(persianFa).setCalendar(persian).format('YYYY/MM/DD HH:mm:ss')}</td>
        <td>{translateTypes[e.translateType] || "نامشخص"}</td>
        <td>{translateLangs[e.translateFrom] || "نامشخص"}</td>
        <td>{translateLangs[e.translateTo] || "نامشخص"}</td>
        <td><Link target="_blank" href={translateFileSrc}><LinkIcon className="size-6"/></Link></td>
        <td><button onClick={async()=>{if(await flag(1,e.reqId)) setFlagState(1)}} className={" hover:bg-red-100 px-1 border-2 rounded-full p-1 border-red-500 " + (flagState===1?"bg-red-500":"bg-white")}><NoSymbolIcon className="size-6"/></button>
        <button onClick={async()=>{if(await flag(2,e.reqId)) setFlagState(2)}} className={"hover:bg-yellow-100 mx-1 px-1 border-2 rounded-full p-1 border-yellow-500 " + (flagState===2?"bg-yellow-500":"bg-white")}><QueueListIcon className="size-6"/></button>
        <button onClick={async()=>{if(await flag(3,e.reqId)) setFlagState(3)}} className={"hover:bg-emerald-100 mx-1 px-1 border-2 rounded-full p-1 border-emerald-500 " + (flagState===3?"bg-emerald-500":"bg-white")}><DocumentCheckIcon className="size-6"/></button></td>
        <td className="text-justify text-sm font-normal">{e.translateDescription}</td>
        </tr>
        </>)
}