'use client'
import Logo from '@/public/img/Rouyesh Logo.png'
import Image from 'next/image';
import {dashboardNavBttnList} from '@/app/lib/placeholder-data'
import SidenavButton from './sidenav-button';
import Link from 'next/link'
import { ArrowRightEndOnRectangleIcon } from '@heroicons/react/24/outline';
import { signOut } from "next-auth/react"
import { useState } from 'react';
export default function Sidenav(){
    const [isOpen, setIsOpen] = useState(false);
    return(<>
    <div style={{transform:(isOpen?'rotate(0deg)':'rotate(90deg)'),right:isOpen?'192px':'0px'}} onClick={()=>{return isOpen?setIsOpen(false):setIsOpen(true)}}className="bg-emerald-50 z-50 fixed text-4xl font-bold p-3 pb-4 -mt-1 cursor-pointer hover:bg-emerald-200 duration-500 w-fit">|||</div>
        <div style={{right:isOpen?'0px':'-192px'}} className="overflow-scroll md:overflow-hidden h-screen duration-500 fixed flex flex-col justify-between w-48 bg-slate-50 shadow-md">
            <Link href="/"> <Image quality={1} className="duration-300 px-4 hover:bg-emerald-200 size-full shadow-sm bg-emerald-50" alt="آموزشگاه رویش" src={Logo}/></Link>
            <nav className="flex-wrap flex flex-col justify-evenly bg-gradient-to-b from-emerald-50 to-indigo-50 h-full">
            {dashboardNavBttnList.map((e, i) => {
                const Icon = e.icon;
                return <SidenavButton key={'sidenav-button-'+i} name={e.name} href={e.href}><Icon className="size-6"/></SidenavButton>;
            })}
            </nav>
            <button onClick={()=>signOut({callbackUrl:"/"})} className="duration-300 flex gap-2 pr-8 text-xl font-bold px-4 py-2 hover:shadow-md bg-indigo-200 hover:bg-indigo-300"><ArrowRightEndOnRectangleIcon className="size-6"/>خروج</button>
        </div>
    </>)
}