'use client'
import Image from "next/image";
import {useEffect} from "react";

export default function Home() {
	const moveableList = [[
	"pA","pB","pC","pD"
	],]
	useEffect(()=>{
		moveableList[0].map(e=>{
			const ela = document.getElementById(e);
			const observer = new IntersectionObserver(entries=>{
				console.log(entries[0].intersectionRatio)
				if (entries[0].intersectionRatio > 0) ela.style.opacity = '100%';
				return;
			})
			if(!!ela)observer.observe(ela)
		})
	},[])
  return (<>
	<div className="h-72 bg-gradient-to-b from-blue-100 to-green-50 shadow-sm">
		<p className="absolute right-1/2 translate-x-1/2 mt-5 text-2xl font-bold">رویش استعدادهای زبان</p>
		<div className="flex justify-evenly w-full absolute mt-52">
			<p id="pA" style={{opacity:"0%",transition:"1s"}} className="text-4xl text-red-300">Hello</p>
			<p id="pB" style={{opacity:"0%",transition:"1s"}} className="text-4xl text-sky-300">Salut</p>
			<p id="pC" style={{opacity:"0%",transition:"1s"}} className="text-4xl text-amber-300">Hallo</p>
			<p id="pD" style={{opacity:"0%",transition:"1s"}} className="text-4xl text-emerald-300">سلام</p>
		</div>
	</div>
  </>);
}
