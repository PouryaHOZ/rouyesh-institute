'use client'
import Logo from '@/public/img/Rouyesh Logo.png'
import Image from 'next/image';
import {adminDashboardNavBttnList} from '@/app/lib/placeholder-data'
import SidenavButton from './sidenav-button';
import Link from 'next/link'
import { ArrowRightEndOnRectangleIcon } from '@heroicons/react/24/outline';
import { signOut } from "next-auth/react"
import { useRef, useState } from 'react';
import { ChevronDoubleRightIcon } from '@heroicons/react/24/outline';
export default function Sidenav(){
    const [isOpen, setIsOpen] = useState(false);
    const divRef = useRef<HTMLDivElement>(null)
    return(<div className="fixed z-[1000]">
    <div className="fixed z-40 top-0 right-0 w-screen h-screen bg-gray-700 duration-500" style={{opacity:isOpen?0.5:0,pointerEvents:isOpen?'all':'none'}} onClick={()=>setIsOpen(false)}/>
    <div style={{transform:(isOpen?'rotate(0deg)':'rotate(180deg)'),right:isOpen?divRef.current?.clientWidth+'px':'0px'}} onClick={()=>{return isOpen?setIsOpen(false):setIsOpen(true)}}className="bg-indigo-400 z-50 fixed text-4xl font-bold p-3 pb-4 -mt-1 cursor-pointer hover:bg-indigo-600 duration-500 w-fit"><ChevronDoubleRightIcon className='size-12'/></div>
        <div ref={divRef} style={{right:isOpen?'0px':divRef.current?-1*divRef.current.clientWidth+'px':'-196px'}} className="overflow-scroll z-50 md:overflow-hidden h-screen duration-500 fixed flex flex-col justify-between w-36 bg-slate-50 shadow-md">
            <Link href="/"> <Image quality={1} className="duration-300 px-4 pt-4 hover:bg-indigo-200 size-full shadow-sm bg-indigo-50" alt="آموزشگاه رویش" src={Logo}/></Link>
            <nav className="flex-wrap flex flex-col justify-evenly bg-gradient-to-b from-indigo-50 to-indigo-50 h-full">
            {adminDashboardNavBttnList.map((e, i) => {
                const Icon = e.icon;
                return <SidenavButton key={'sidenav-button-'+i} name={e.name} href={e.href}><Icon className="size-6"/></SidenavButton>;
            })}
            </nav>
            <button onClick={()=>signOut({callbackUrl:"/"})} className="duration-300 flex gap-2 pr-8 text-xl font-bold px-4 py-2 hover:shadow-md bg-indigo-200 hover:bg-indigo-300"><ArrowRightEndOnRectangleIcon className="size-6"/>خروج</button>
        </div>
    </div>)
}