'use client'
import {useState} from 'react'
import {ArrowRightCircleIcon, ArrowLeftCircleIcon} from "@heroicons/react/24/solid"

export function BannerShowcase({xJump, children, n, className} : {xJump:number, children: React.ReactNode, n: number, className: string}){
	const [pos, changePos] = useState(-1*(n)*xJump+36)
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
	return (<div className={"w-full overflow-clip h-fit py-4 "+className}>
		<div className="banner-showcase h-full">
			<div className="flex flex-nowrap w-max relative duration-[1s]" style={{right:(pos+"px")}}>{children}{children}{children}</div>
		</div>
		<div className="flex relative bottom-1/2">
			<ArrowRightCircleIcon onClick={()=>movement(true)} className="text-black size-12 mr-6 hover:cursor-pointer"/>
			<ArrowLeftCircleIcon onClick={()=>movement(false)} className="text-black size-12 mr-auto ml-6 hover:cursor-pointer"/>
		</div>
	</div>);
}