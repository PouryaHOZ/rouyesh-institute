import Logo from "@/public/img/Rouyesh Logo.png"
import Image from "next/image"
import Link from 'next/link'
import {CheckIcon} from "@heroicons/react/24/solid"
import {clsx} from "clsx"
import {bannerShowcaseList} from '@/app/lib/placeholder-data'

export function ClassShopList({ t }: { t: number }){
	return(<>
		{bannerShowcaseList[t].map((e,i)=>{
			return (<div style={{color:"black"}} key={i} className="inline-block">
				<div className={clsx("aspect-[16/9] flex flex-col gap-2 w-72 pb-2 border-solid border-8 rounded-2xl shadow-md items-center justify-evenly m-4",
					{"bg-sky-50 border-blue-300":t==0,
					"bg-amber-50 border-amber-300":t==1,
				})}>
				<Image quality={1} src={Logo} className="size-16" alt="آموزشگاه رویش"/>
				<h1 className="font-bold text-3xl w-full text-center shadow-sm pb-2">{e.title}</h1>
				<div className=" px-2">
					{e.features.map((e,i)=>{
						return (<p key={i}><CheckIcon className="size-8 ml-2 inline-block text-emerald-600"/>{e}</p>)
					})}
				</div>
				<Link href={e.href} className={clsx("border-2 border-solid rounded-2xl px-4 py-0.5 text-xl focus:ring",
					{"bg-white active:bg-blue-200 hover:bg-blue-50 border-blue-500 focus:ring-blue-200":t==0,
					"bg-white active:bg-amber-200 hover:bg-amber-50 border-amber-500 focus:ring-amber-200":t==1,})}>مطالعه بیشتر و ثبت نام</Link>
			</div></div>)
		})}
	</>)
}