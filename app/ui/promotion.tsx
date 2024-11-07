'use client'
import { useState, useEffect, useRef } from 'react';
export default function Promotion({children}: {children: React.ReactNode}){
    const [isAtBottom, setIsAtBottom] = useState(true);
    const isAtBottomStyle= {
        position:'fixed',
        bottom:'20px',
    }
    const isntAtBottomStyle ={
        position:'sticky',
        top:'80px',
    }
    const divRef = useRef<HTMLDivElement>(null)
    useEffect(()=>{
        const observer = new IntersectionObserver(entries=>{
            setIsAtBottom(entries[0].intersectionRatio > 0?true:false)
        })
        if (divRef.current) observer.observe(divRef.current)
        return()=>{
            if (divRef.current) observer.unobserve(divRef.current)
        }

    },[divRef])
    return (<div style={(isAtBottom?isAtBottomStyle:isntAtBottomStyle)} ref={divRef}>{children}</div>)
}