import Image from 'next/image'
import Logo from '@/public/img/Rouyesh Logo.png'
import {PhoneIcon, MapPinIcon} from '@heroicons/react/20/solid'
import Gmail from '@/public/img/gmail.svg'
import Instagram from '@/public/img/instagram.svg'
import Link from "next/link"
import {DropdownList} from '@/app/lib/definitions'
import {DropdownBttn} from '@/app/ui/buttons'
import {navBttnList} from '@/app/lib/placeholder-data';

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

export function Header(){

	return(<header className="min-h-16 flex flex-wrap px-2 w-full shadow-lg fixed items-center backdrop-blur-md bg-white z-50">
		<Link className="inline-block size-16 z-20" href="/"><Image src={Logo} alt="آموزشگاه رویش"/></Link>
		<Nav list={navBttnList}/>
		<Link className="link border-2 relative mr-auto ml-1 border-amber-300 rounded-lg p-2 z-20 h-fit w-fit hover:bg-amber-50 focus:bg-amber-100 focus:ring focus:ring-amber-50" href="/login">ورود / ثبت نام</Link>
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
				<Link href="https://maps.google.com/maps?ll=35.023667,50.353972&z=16&t=m&hl=fa&gl=US&mapclient=embed&q=35%C2%B001%2725.2%22N%2050%C2%B021%2714.3%22E%2035.023667%2C%2050.353972@35.0236667,50.3539722" className="link">آدرس: ساوه، میدان مادر، خیابان شریعتی 12، کوچه داروخانه شبانه روزی<MapPinIcon className="size-8 inline-block mr-4"/></Link>
				<Link href="https://maps.app.goo.gl/gCtuXYquPZVzW4q38" target="_blank"><iframe title="IntitiutePlace" className="mx-auto" width="300" height="300" src="https://maps.google.com/maps?width=300&amp;height=300&amp;hl=fa&amp;coord=35.0236536,50.3530045&amp;q=35°01'25.2N+50°21'14.3E&amp;ie=UTF8&amp;t=&amp;z=17&amp;iwloc=B&amp;output=embed" scrolling="no"/></Link>
			</div>
		</div>
	</footer>
	<p className="mt-4 pb-2 text-center text-gray-700 w-full bg-gray-100">آموزشگاه زبان رویش {new Date().getFullYear()} &copy;</p>
	<p className="text-center text-emerald-800 text-md  w-full bg-blue-100">طراحی و اجرا پوریا حبیب اله زاده</p></>)
}