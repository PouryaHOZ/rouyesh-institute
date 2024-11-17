'use client'
import { redirect, usePathname, useSearchParams } from "next/navigation";
import {useDebouncedCallback} from 'use-debounce';

export default function Search(){
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const params = new URLSearchParams(searchParams);
    const handleSearch = useDebouncedCallback((term:string) => {

        if (term) {
          params.set('q', term);
        } else {
          params.delete('q');
        }
        window.location.href=(`${pathname}?${params.toString()}`);
      }, 300);
    return(<input type="search" placeholder='جست و جو' defaultValue={params.get('q') || ''} className="w-1/2 border-2 border-gray-100 rounded-lg shadow-sm p-2 text-xl" onChange={(e)=>{handleSearch(e.target.value)}}/>)
}