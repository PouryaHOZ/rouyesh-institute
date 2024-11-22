'use client'

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ChevronDoubleLeftIcon, ChevronDoubleRightIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

export default function Pagination({maxPages}:{maxPages:number}){
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams.get('p')) || 1;
    const paginationHandle = (page:string)=>{
        const params = new URLSearchParams(searchParams);
        params.set('p', page);
        return `${pathname}?${params.toString()}`
    }
    return(<div className="flex gap-1 justify-center w-fit" style={{direction:'ltr'}}>
            <Link href={paginationHandle('1')} className="py-1 text-2xl bg-amber-100 hover:bg-amber-200"><ChevronDoubleLeftIcon className="size-8"/></Link>
            <Link href={paginationHandle((currentPage-1).toString())} className="py-1 text-2xl bg-amber-100 hover:bg-amber-200"><ChevronLeftIcon className="size-8"/></Link>
            { 
                Array.from({ length: (9) }, (_, index) => (index + 1)).map((value) => {
                  const newValue = currentPage>4?currentPage-5+value:value;
                return(<Link key={newValue} href={paginationHandle(newValue.toString())} className={"px-2 py-1 text-2xl hover:bg-amber-200 " + (newValue===currentPage?'bg-amber-300':'bg-amber-100')}>
                  {newValue}
                </Link>)}
              )
            }
            <Link href={paginationHandle((currentPage+1).toString())} className="py-1 text-2xl bg-amber-100 hover:bg-amber-200"><ChevronRightIcon className="size-8"/></Link>
            <Link href={paginationHandle((maxPages).toString())} className="py-1 text-2xl bg-amber-100 hover:bg-amber-200"><ChevronDoubleRightIcon className="size-8"/></Link>
    </div>)
}
