'use client'
import {useState} from 'react'
import {ArrowRightCircleIcon, ArrowLeftCircleIcon} from "@heroicons/react/24/solid"

export function BannerShowcase({xJump, children, n, className} : {xJump:number, children: React.ReactNode, n: number, className: string}){
	const [pos, changePos] = useState(-1*(n)*xJump)
	const movement = (inp: boolean) =>{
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
	return (<div className={"w-[90vw] overflow-clip "+className}>
		<div className="overflow-clip banner-showcase h-full">
			<div className="flex flex-nowrap w-max relative duration-[1s]" style={{right:(pos+"px")}}>{children}{children}{children}</div>
		</div>
		<ArrowRightCircleIcon onClick={()=>movement(true)} className="text-black relative size-12 bottom-1/2 inline mr-6 hover:cursor-pointer"/>
		<ArrowLeftCircleIcon onClick={()=>movement(false)} style={{right:"calc(100% - 134px)"}} className="text-black relative size-12 bottom-1/2 inline hover:cursor-pointer"/>
	</div>);
}