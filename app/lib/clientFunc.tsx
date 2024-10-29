'use client';
import {useEffect, useState} from "react";

export function ShowOnView({children, id} : {children: React.ReactNode, id: string}){
	const [state, changeState]= useState("0%");
	useEffect(()=>{
		const el = document.getElementById(id)
		const observer = new IntersectionObserver(entries=>{
			if(entries[0].intersectionRatio>0) {
				changeState("100%")
				return 1
			}
			return 0;
			
		})
		if(!!el) observer.observe(el)
		
	},[])
	return(<div style={{opacity:state,transitionDuration:"2s"}} id={id}>{children}</div>);
}