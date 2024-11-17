"use client"
import Image from "next/image"
import {flag} from "./table";
import { LinkIcon, QueueListIcon, NoSymbolIcon, DocumentCheckIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useState } from "react";
import { getUser, translateLangs, translateTypes } from "@/app/lib/definitions";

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

export default function Row({e,profileImageSrc,translateFileSrc}:{e:translationRequest,profileImageSrc:string,translateFileSrc:string}){
    const [flagState, setFlagState] = useState(e.flag);
    return(<tr className="table-row">
        <td><Image className="shadow-md rounded-2xl" src={profileImageSrc} alt="" width="64" height="64"/></td>
        <td>{e.users.firstName} {e.users.lastName}</td>
        <td>{e.users.mobile}</td>
        <td>{translateTypes[e.translateType] || "نامشخص"}</td>
        <td>{translateLangs[e.translateFrom] || "نامشخص"}</td>
        <td>{translateLangs[e.translateTo] || "نامشخص"}</td>
        <td><Link target="_blank" href={translateFileSrc}><LinkIcon className="size-6"/></Link></td>
        <td><button onClick={async()=>{if(await flag(1,e.userId)) setFlagState(1)}} className={" hover:bg-red-100 px-1 border-2 rounded-full p-1 border-red-500 " + (flagState===1?"bg-red-500":"bg-white")}><NoSymbolIcon className="size-6"/></button>
        <button onClick={async()=>{if(await flag(2,e.userId)) setFlagState(2)}} className={"bg-white hover:bg-yellow-100 mx-1 px-1 border-2 rounded-full p-1 border-yellow-500 " + (flagState===2?"bg-yellow-500":"bg-white")}><QueueListIcon className="size-6"/></button>
        <button onClick={async()=>{if(await flag(3,e.userId)) setFlagState(3)}} className={"bg-white hover:bg-emerald-100 px-1 border-2 rounded-full p-1 border-emerald-500 " + (flagState===3?"bg-emerald-500":"bg-white")}><DocumentCheckIcon className="size-6"/></button></td>
        </tr>)
}