import Image from 'next/image'
import Logo from '@/public/img/Rouyesh Logo.png'
import {PhoneIcon, MapPinIcon} from '@heroicons/react/20/solid'
import Instagram from '@/public/img/instagram.svg'
import Link from "next/link"
import {DropdownList} from '@/app/lib/definitions'
import {DropdownBttn} from '@/app/ui/buttons'
import {navBttnList} from '@/app/lib/placeholder-data';
import { getServerSession } from 'next-auth'
import { authOptions } from '../api/auth/[...nextauth]/authOptions'
import { cookies } from 'next/headers'
import { AtSymbolIcon } from '@heroicons/react/24/outline'
import PouryaHOZ from '@/public/img/PouryaHOZ.jpg'
import instituteLocationGmaps from '@/public/img/institute-location-gmaps.png'

function Nav({list} :{list: DropdownList}){

	return(<nav className="flex w-full sm:w-1/2 sm:text-xl flex-wrap md:gap-5 justify-evenly items-center">
		{list.map((e,i)=>{
			if (e.type) {
				return(<DropdownBttn key={"nav-bttn-"+i} title={e.title} child={e.children}/>)
			} else {
				return(<Link key={"nav-bttn-"+i} className="link font-normal z-20" href={e.href?e.href:''}>{e.title}</Link>)
			}
		})}
	</nav>)
}


export async function Header(){
	const session = await getServerSession(authOptions)
	const isSession = session?.user ?? false;
	const cookie = await cookies();
	
	const username = isSession && cookie.has('user') 
    ? JSON.parse(cookie.get('user')!.value)?.firstName ?? '' 
    : '';

	return(<header className="h-16 flex w-screen shadow-lg bg-cyan-400 fixed items-center justify-between px-4 sm:px-0 sm:justify-around backdrop-blur-md z-50">
		<Link className="sm:w-16 w-24 z-20" href="/"><Image quality={1} src={Logo} alt="آموزشگاه رویش"/></Link>
		<Nav list={navBttnList}/>
		<Link className="link text-nowrap border-2 w-fit relative bg-white border-amber-300 rounded-lg p-2 z-20 h-fit hover:bg-amber-50 focus:bg-amber-100 focus:ring focus:ring-amber-50"
			href={isSession?"/dashboard":"/auth/login"}>
				{isSession ? `سلام ${username}!` : 'ورود / ثبت نام'}
		</Link>
		<div className="z-10 bg-gradient-to-r from-blue-400 to-cyan-400 to-80% w-full fixed h-16"/>
	</header>)
}

export function Footer(){
	return(<><footer className="rounded-3xl bg-sky-100 flex pt-6 pb-12 items-center gap-10 flex-col">
		<div className='flex w-full flex-col gap-10 sm:gap-0 sm:flex-row flex-wrap px-4 pt-2 justify-around'>
		<div className=" flex-col flex">
			<h2 className="text-2xl font-bold mb-2">راهنمای سایت</h2>
		</div>
		<div className=" flex-col flex gap-2">
			<h2 className="text-2xl font-bold mb-2">آموزشگاه رویش</h2>
			<div className="flex flex-col">
				<Link className="link" href="/aboutus">درباره ما</Link>
				<Link className="link" href="/contactus">تماس با ما</Link>
			</div>
		</div>
		<div className=" flex-col flex gap-2 ">
			<h2 className="text-2xl font-bold mb-2">راه های ارتباطی</h2>
			<div className="flex flex-col flex-wrap gap-10">
				<div className="flex flex-row w-full flex-wrap gap-6 justify-evenly">
					<Link rel="noopener noreferrer" className="link flex gap-2 items-end flex-row-reverse rounded-2xl border-b-2 hover:bg-amber-50 duration-500 border-amber-400 pb-2" href="mailto:rouyesh78@yahoo.com"><AtSymbolIcon className="size-10"/>rouyesh78@yahoo.com</Link>
					<Link rel="noopener noreferrer" className="link flex gap-2 items-end flex-row-reverse rounded-2xl border-b-2 hover:bg-amber-50 duration-500 border-amber-400 pb-2" target="_blank" href="https://www.instagram.com/amoozesh_zaban53"> <Image className="size-10" src={Instagram} alt="اینستاگرام"/>amoozesh_zaban53</Link>
				</div>
				<div className="flex flex-row-reverse items-end gap-4">
					<PhoneIcon className="size-8"/>
					<div className="flex-col gap-4 flex" style={{direction:"ltr"}}>
						<div className="flex-row gap-2">
							<p className="gap-4 flex flex-wrap "><Link className="link hover:text-emerald-500 rounded-2xl border-b-2 hover:bg-emerald-100 duration-500 border-emerald-400" href="tel:08642229818">086 4222 9818</Link> - <Link className="link hover:text-emerald-500 rounded-2xl border-b-2 hover:bg-emerald-100 duration-500 border-emerald-400" href="tel:08642221418">086 4222 1418</Link> - <Link className="link hover:text-emerald-500 rounded-2xl border-b-2 hover:bg-emerald-100 duration-500 border-emerald-400" href="tel:09127560146">0912 756 0146</Link></p>
						</div>
						
					</div>
				</div>
				{/*<iframe title="institute-address-over-map" className="w-full sm:w-[300px] rounded-2xl shadow-md mx-auto lg:mr-auto" src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3267.3222767826414!2d50.3539722!3d35.0236667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzXCsDAxJzI1LjIiTiA1MMKwMjEnMTQuMyJF!5e0!3m2!1sen!2s!4v1731311279453!5m2!1sen!2s" width="300" height="300" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>*/}
				<Link href="https://maps.app.goo.gl/gCtuXYquPZVzW4q38" className="w-full sm:w-[300px] rounded-2xl shadow-md mx-auto lg:mr-auto"><Image quality={100} src={instituteLocationGmaps} alt=""/></Link>
			</div>
		</div></div>
		<Link href="https://maps.app.goo.gl/gCtuXYquPZVzW4q38" className="link flex w-fit flex-row-reverse border-b-2 border-amber-400 pb-2 items-end h-fit">آدرس: ساوه، میدان مادر، خیابان شریعتی 12، کوچه داروخانه شبانه روزی<MapPinIcon className="size-8 inline-block mr-4"/></Link>
	</footer>
	<div className="flex flex-col relative bg-sky-400">
		<p className="relative pt-2 bottom-[18px] w-fit text-center text-gray-700 mx-auto px-6 bg-sky-400 rounded-3xl">تمام حقوق برای <span className="font-bold text-black">آموزشگاه زبان رویش</span> محفوظ است.</p>
		<p className="text-gray-700 text-center flex gap-2 justify-center items-center">طراحی و توسعه، <span className="font-bold text-black">پوریا حبیب اله زاده</span><Image src={PouryaHOZ} className="rounded-full size-12" alt=""/></p>
	</div>
	</>)
}