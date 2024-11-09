'use client'
import { usePathname } from "next/navigation"
import Link from 'next/link'
export default function SidenavButton({name, href, children}: {name: string, href: string, children: React.ReactNode}){
    const pathname = usePathname()
    return (<Link href={href}
        className={"w-full text-xl items-center gap-2 font-bold pr-6 py-2 flex hover:bg-indigo-50 hover:text-amber-500 hover:shadow-md " + (pathname==href?"bg-indigo-100 shadow-md":"")}>
            {children}{name}</Link>)
}