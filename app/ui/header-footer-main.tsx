import Image from 'next/image'
import Logo from '@/public/img/Rouyesh Logo.png'
import {PhoneIcon} from '@heroicons/react/20/solid'
import Gmail from '@/public/img/gmail.svg'
import Instagram from '@/public/img/instagram.svg'
import Link from "next/link"

export function Header(){
	return(<header className="h-16 px-2 w-full shadow-sm fixed backdrop-blur-md z-10">
		<Image className="size-16" src={Logo} alt="آموزشگاه رویش"/>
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
				<div className="flex flex-row-reverse items-top gap-2">
					<PhoneIcon className="size-8"/>
					<div className="flex-col" style={{direction:"ltr"}}>
						<div className="flex-row gap-2">
							<p><Link className="link" href="tel:08642229818">086 4222 9818</Link> - <Link className="link" href="tel:08642221418">086 4222 1418</Link></p>
						</div>
						<Link className="link" href="tel:09127560146">0912 756 0146</Link>
					</div>
				</div>
			</div>
		</div>
	</footer>
	<p className="mt-4 text-center text-gray-700 w-full bg-gray-100">آموزشگاه زبان رویش {new Date().getFullYear()} &copy;</p>
	<p className="text-center text-sm text-gray-500 w-full bg-gray-100">ساخته شده توسط پوریا حبیب اله زاده</p></>)
}