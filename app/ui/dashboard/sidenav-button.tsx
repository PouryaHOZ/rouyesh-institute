'use client'
import { usePathname } from "next/navigation"
import Link from 'next/link'
export default function SidenavButton({name, href, children}: {name: string, href: string, children: React.ReactNode}){
    const pathname = usePathname()
    return (<Link href={href}
        className={"w-full text-xl duration-300 items-center gap-4 font-bold justify-start pr-4 py-4 flex hover:bg-indigo-50 hover:text-amber-500 hover:shadow-md " + (pathname==href?"bg-indigo-100 shadow-md":"")}>
            {children}{name}</Link>)
}