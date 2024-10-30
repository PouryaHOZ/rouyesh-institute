'use client'
import Link from 'next/link'
import {useState} from 'react';
import {ChevronDownIcon} from '@heroicons/react/24/outline'
import {DropdownItem} from "@/app/lib/definitions"

export function DropdownBttn(
    {title, child}:
    {title:string, child: DropdownItem[] | undefined}){
	const [isDown, setIsDown]=useState(false);
	
	return(<>
	<button
        onMouseOver={()=>{setIsDown(true)}}
        onMouseLeave={()=>{setIsDown(false)}}
        className="z-40 hover:text-amber-500 text-lg sm:text-xl mx-2 sm:mx-5 duration-200 after:mr-1">
            {title}
            <ChevronDownIcon className="size-8"/>
    </button>
    
	<div
        onMouseOver={()=>{setIsDown(true)}}
        onMouseLeave={()=>{setIsDown(false)}}
        style={{top:isDown?'4rem':'-10rem'}}
        className='hover:top-14 fixed border-solid border-2 w-fit h-fit duration-1000 bg-gradient-to-b from-teal-100 to-white to-20% pt-2'>
            {child && child.map((e, i) => (
                        e.children?(<div key={i}>
                            <h1>{e.title}</h1>
                            {Array.isArray(e.children) && e.children.map((c, j) => (
                                <Link key={j} className='link' href={c.href?c.href:''}>
                                    {c.title}
                                </Link>
                            ))}
                        </div>) : (
                    <Link key={i} className='link' href={e.href?e.href:''}>
                        {e.title}
                    </Link>
                )))}
    </div>
	</>);
}