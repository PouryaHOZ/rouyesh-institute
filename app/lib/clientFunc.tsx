'use client';
import {useEffect, useRef, useState} from "react";

export function ShowOnView({children} : {children: React.ReactNode}){
	const [state, changeState]= useState(false);
	const divRef = useRef<HTMLDivElement>(null)
	useEffect(()=>{
		const el = divRef.current
		if (!el) return;
		const observer = new IntersectionObserver(entries=>{
			if(entries[0].intersectionRatio>0) {
				changeState(true)
				observer.disconnect()
			}
		},{ threshold: 0.1 })
		if(!!el) observer.observe(el)

		return () => {
			observer.disconnect();
		};
	},[])
	return(<div ref={divRef} style={{opacity:state?'100%':'1%',transitionDuration:"2s"}}>{children}</div>);
}