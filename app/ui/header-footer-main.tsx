import Image from 'next/image'
import Logo from '@/public/img/Rouyesh Logo.png'
import {PhoneIcon, MapPinIcon} from '@heroicons/react/20/solid'
import Gmail from '@/public/img/gmail.svg'
import Instagram from '@/public/img/instagram.svg'
import Link from "next/link"
import {DropdownList} from '@/app/lib/definitions'
import {DropdownBttn} from '@/app/ui/buttons'
import {navBttnList} from '@/app/lib/placeholder-data';
import { getServerSession } from 'next-auth'
import { authOptions } from '../api/auth/[...nextauth]/authOptions'
import { cookies } from 'next/headers'

function Nav({list} :{list: DropdownList}){

	return(<nav className="flex flex-wrap gap-3 md:gap-5 items-center mr-3">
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
	const isSession = session?session.user?true:false:false;
	const cookie = await cookies();
	
	const username = isSession?cookie.has('user')?JSON.parse(cookie.get('user')!.value).firstName:'':'';

	return(<header className="min-h-16 flex flex-wrap px-2 w-full shadow-lg fixed items-center backdrop-blur-md bg-white z-50">
		<Link className="inline-block size-16 z-20" href="/"><Image quality={1} src={Logo} alt="آموزشگاه رویش"/></Link>
		<Nav list={navBttnList}/>
		<Link className="link border-2 relative mr-auto ml-1 border-amber-300 rounded-lg p-2 z-20 h-fit w-fit hover:bg-amber-50 focus:bg-amber-100 focus:ring focus:ring-amber-50"
			href={isSession?"/dashboard":"/auth/login"}>{
				isSession?'سلام '+username+'!':'ورود/ثبت نام'
		}</Link>
		<div className="z-10 bg-white w-full fixed h-16"/>
	</header>)
}

export function Footer(){
	return(<><footer className="flex flex-col gap-10 sm:gap-0 sm:flex-row flex-wrap px-4 shadow-inner pt-2 justify-between">
		<div className=" flex-col flex">
			<h1 className="text-2xl font-bold mb-2">راهنمای سایت</h1>
		</div>
		<div className=" flex-col flex gap-2">
			<h1 className="text-2xl font-bold mb-2">آموزشگاه رویش</h1>
			<div className="flex flex-col">
				<Link className="link" href="/aboutus">درباره ما</Link>
				<Link className="link" href="/contactus">تماس با ما</Link>
			</div>
		</div>
		<div className=" flex-col flex gap-2">
			<h1 className="text-2xl font-bold mb-2">راه های ارتباطی</h1>
			<div className="flex flex-col flex-wrap gap-4">
				<div className="flex flex-row w-full flex-wrap justify-evenly">
					<Link className="link" href="mailto:Rouyesh@yahoo.com"> <Image className="size-10" src={Gmail} alt="جیمل"/></Link>
					<Link className="link" target="_blank" href="https://www.instagram.com/amoozesh_zaban53"> <Image className="size-10" src={Instagram} alt="اینستاگرام"/></Link>
				</div>
				<div className="flex flex-row-reverse items-top gap-4">
					<PhoneIcon className="size-8"/>
					<div className="flex-col" style={{direction:"ltr"}}>
						<div className="flex-row gap-6">
							<p className="gap-2 flex flex-wrap"><Link className="link" href="tel:08642229818">086 4222 9818</Link> - <Link className="link" href="tel:08642221418">086 4222 1418</Link></p>
						</div>
						<Link className="link" href="tel:09127560146">0912 756 0146</Link>
					</div>
				</div>
				<Link href="https://maps.app.goo.gl/gCtuXYquPZVzW4q38" className="link">آدرس: ساوه، میدان مادر، خیابان شریعتی 12، کوچه داروخانه شبانه روزی<MapPinIcon className="size-8 inline-block mr-4"/></Link>
				<iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3267.3222767826414!2d50.3539722!3d35.0236667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzXCsDAxJzI1LjIiTiA1MMKwMjEnMTQuMyJF!5e0!3m2!1sen!2s!4v1731311279453!5m2!1sen!2s" width="300" height="300" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
			</div>
		</div>
	</footer>
	<p className="mt-4 pb-2 text-center text-gray-700 w-full bg-gray-100">آموزشگاه زبان رویش {new Date().getFullYear()} &copy;</p>
	<p className="text-center text-emerald-800 text-md  w-full bg-blue-100">طراحی و اجرا پوریا حبیب اله زاده</p></>)
}