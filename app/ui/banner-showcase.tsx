'use client'
import {useState, useRef, useEffect} from 'react'
import {ArrowRightCircleIcon, ArrowLeftCircleIcon} from "@heroicons/react/24/solid"

export function BannerShowcase({children, n, className} : {children: React.ReactNode, n: number, className?: string}){
	const [width, setWidth] = useState(0)
	const [pos, changePos] = useState(0)
	const [height, setHeight] = useState(0)
	const divRef= useRef<HTMLDivElement | null>(null)
	useEffect(()=>{
		if(divRef.current){
			setHeight(divRef.current.clientHeight)
			setWidth(divRef.current.clientWidth)
			changePos(width/-3);
		}
	},[divRef.current])
	const movement = (inp: boolean) =>{
		const xJump = width/3/n
		const posN = (pos)/xJump+n*1
		if(inp){
			if(posN>2){
				changePos(pos-xJump*7)
			}
			else changePos(pos+xJump*1)
		} else {
			if(posN<-2){
				changePos(pos+xJump*7)
			}
			else changePos(pos-xJump*1)
		}
	}
	return (<div style={{height:height}} className={"w-[85vw] h-fit container overflow-clip "+className}>
		<div className="banner-showcase h-full">
			<div className="flex flex-nowrap w-max relative duration-[1s] gap-4" style={{right:(pos+"px")}} ref={divRef}>{children}{children}{children}</div>
		</div>
		<div className="flex relative bottom-1/2">
			<ArrowRightCircleIcon onClick={()=>movement(true)} className="text-black opacity-50 size-12 mr-6 hover:cursor-pointer"/>
			<ArrowLeftCircleIcon onClick={()=>movement(false)} className="text-black opacity-50 size-12 mr-auto ml-6 hover:cursor-pointer"/>
		</div>
	</div>);
}