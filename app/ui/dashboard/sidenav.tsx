'use client'
import Logo from '@/public/img/Rouyesh Logo.png'
import Image from 'next/image';
import {dashboardNavBttnList} from '@/app/lib/placeholder-data'
import SidenavButton from './sidenav-button';
import Link from 'next/link'
import { ArrowRightEndOnRectangleIcon } from '@heroicons/react/24/outline';
import { signOut } from "next-auth/react"
export default function Sidenav(){
    return(
        <div className="flex flex-col justify-between w-48 h-screen bg-slate-50 shadow-md">
            <Link href="/"> <Image quality={1} className="px-4 shadow-sm bg-emerald-50" alt="آموزشگاه رویش" src={Logo}/></Link>
            <nav>
            {dashboardNavBttnList.map((e, i) => {
                const Icon = e.icon;
                return <SidenavButton key={'sidenav-button-'+i} name={e.name} href={e.href}><Icon className="size-6"/></SidenavButton>;
            })}
            </nav>
            <button onClick={()=>signOut({callbackUrl:"/"})} className="flex gap-2 pr-8 text-xl font-bold px-4 py-2 hover:shadow-md bg-indigo-300 hover:bg-indigo-400"><ArrowRightEndOnRectangleIcon className="size-6"/>خروج</button>
        </div>
    )
}