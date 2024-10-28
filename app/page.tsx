import Image from "next/image";
import {useEffect} from "react";
import {ShowOnView} from '@/app/lib/clientFunc';

export default function Home() {
  return (<>
	<div className="h-72 bg-gradient-to-b from-blue-100 to-green-50 shadow-sm">
		<p className="absolute right-1/2 translate-x-1/2 mt-5 text-2xl font-bold">رویش استعدادهای زبان</p>
		<div className="flex justify-evenly w-full absolute mt-52">
		{["Hello","Hallo","Salut","السلام علبکم"].map((e,i)=>{
			return (<ShowOnView key={"p"+(i+1)} id={"p"+(i+1)}>
			<p
			style={{
				opacity:"100%",
				animation:"home-top-float-text 12s cubic-bezier(.65,.05,.36,1) infinite",
				animationDelay:(Math.floor(Math.random()*10)*400+"ms"),
				transform:"rotateZ("+(Math.floor(Math.random()*60)-30)+"deg)",
				}}
			className={"relative text-4xl text-"+(i==0?"red":i==1?"amber":i==2?"sky":"emerald")+"-300 duration-[2s] ease-in-out"}>{e}</p>
			</ShowOnView>)
		})}
		</div>
	</div>
  </>);
}
