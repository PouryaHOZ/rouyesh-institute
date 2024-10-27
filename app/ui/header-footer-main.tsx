import Image from 'next/image'
import Logo from '@/public/img/Rouyesh Logo.png'
import {PhoneIcon} from '@heroicons/react/24/solid'
import Gmail from '@/public/img/gmail.svg'
import Instagram from '@/public/img/instagram.svg'
import Link from "next/link"

export function Header(){
	return(<header className="h-16 px-2 w-screen shadow-sm">
		<Image className="size-16" src={Logo} alt="آموزشگاه رویش"/>
	</header>)
}
export function Footer(){
	return(<footer className="flex flex-row flex-wrap">
		<div className="basis-1/5 flex-col flex">
			<h1>راهنمای سایت</h1>
		</div>
		<div className="basis-1/5 flex-col flex">
			<h1>آموزشگاه رویش</h1>
			<p>درباره ما</p>
			<p>تماس با ما</p>
		</div>
		<div className="basis-1/5 flex-col flex">
			<h1>راه های ارتباطی</h1>
			<div className="flex flex-row flex-wrap gap-2">
				<Link href="mailto:Rouyesh@yahoo.com"> <Image src={Gmail} alt="جیمل"/></Link>
				<Link target="_blank" href="https://www.instagram.com/amoozesh_zaban53"> <Image src={Instagram} alt="اینستاگرام"/></Link>
				<div className="">
					<PhoneIcon/>
					<div className="flex-col">
						<div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div>
		</div>
	</footer>)
}