'use client'
import Link from 'next/link'
import {useRef, useState} from 'react';
import {ChevronDownIcon} from '@heroicons/react/24/outline'
import {DropdownItem} from "@/app/lib/definitions"

export function DropdownBttn(
    {title, child}:
    {title:string, child: DropdownItem[] | undefined}){

	const [isDown, setIsDown]=useState(false);
    const divRef = useRef<HTMLDivElement>(null)
    const bttnRef = useRef<HTMLButtonElement>(null)

	
	return(<>
	<button ref={bttnRef}
        onMouseOver={()=>{setIsDown(true)}}
        onMouseLeave={()=>{setIsDown(false)}}
        className="z-20 link flex-col flex pt-4 sm:block sm:pt-0 items-center">
            {title}
            <ChevronDownIcon className="size-4 inline-block sm:mr-0.5"/>
    </button>
    
	<div ref={divRef}
        onMouseOver={()=>{setIsDown(true)}}
        onMouseLeave={()=>{setIsDown(false)}}
        style={{top:isDown?'4rem':divRef.current?(-1*divRef.current.clientHeight+'rem'):'-60rem', left:(bttnRef.current && divRef.current? bttnRef.current.offsetLeft+bttnRef.current.clientWidth-divRef.current.clientWidth:'')}}
        className='block w-fit gap-2 max-h-64 hover:top-14 absolute border-solid border-2 duration-1000 bg-white to-20% p-2'>
            {child && child.map((e, i) => (
                        e.children?(<div key={i} className="inline-block mx-2"><div className="flex flex-col flex-wrap">
                            <h1 className="text-2xl font-bold mb-2 border-b-2 border-solid border-gray-500 pb-2 w-full">{e.title}</h1>
                            {Array.isArray(e.children) && e.children.map((c, j) => (
                                <Link key={j} className='link' href={c.href?c.href:''}>
                                    {c.title}
                                </Link>
                            ))}
                        </div></div>) : (
                    <Link key={i} className='link block my-1' href={e.href?e.href:''}>
                        {e.title}
                    </Link>
                )))}
    </div>
	</>);
}