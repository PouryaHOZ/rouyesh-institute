import {ShowOnView} from '@/app/lib/clientFunc';
import {ClassShopList} from '@/app/ui/class-shop-list';
import {BannerShowcase} from '@/app/ui/banner-showcase';
import Link from 'next/link';
import ImageShowcase from '@/app/ui/image-showcase';
import { StaticImageData } from 'next/image';
import classImage from '@/public/img/illustration of an english class.png'
import translationImage from '@/public/img/a man writing.png'
import Image from 'next/image'

export function IntroductionBanner({
	className, children, imgSrc, id
}:{
	className:string, children: React.ReactNode, imgSrc: StaticImageData[], id:number
}){
	return(<div className={"container mx-auto my-10 flex items-center justify-evenly gap-10 py-10 px-12 rounded-2xl border-solid min-h-96 border-4 w-full shadow-md "+ className + (id%2==1?' flex-col md:flex-row': ' flex-col md:flex-row-reverse')}>
		<div className="flex flex-col w-full items-center flex-wrap gap-5">{children}
		</div>
		<ImageShowcase src={imgSrc}/>
	</div>)
}

export function HomeTopFloatingTexts(){
	const floatingTexts =["Hello","Hallo","Salut","السلام علیکم"];
	return (<>{floatingTexts.map((e,i)=>{
			return (<ShowOnView key={"p"+(i+1)}>
			<p
			style={{
				opacity:"100%",
				animation:"home-top-float-text 12s cubic-bezier(.65,.05,.36,1) infinite",
				animationDelay:(Math.floor(Math.random()*10)*400+"ms"),
				transform:"rotateZ("+(Math.floor(Math.random()*60)-30)+"deg)",
				}}
			className={"relative text-4xl "+(i==0?"text-red-400":i==1?"text-amber-400":i==2?"text-sky-400":"text-emerald-400")+" duration-[2s] ease-in-out"}>{e}</p>
			</ShowOnView>)
		})}</>);
}

export function IntroductionBanners(){
	return(<>
	<div className="bg-sky-200 w-full"><ShowOnView>
		<div className="min-m-5 container mx-auto flex items-center justify-evenly pb-5 px-6 rounded-2xl border-solid max-h-[600px] border-4 shadow-md flex-col-reverse  bg-[rgb(255,236,216)] border-[rgb(255,209,169)]">
			<div className="flex flex-col w-full items-center flex-wrap gap-5">
					<p className="text-lg text-center">آموزش زبان های انگلیسی، فرانسه، آلمانی، ترکی!</p>
					<p className="text-lg text-center">اساتید مجرب، سابقه چندین و چند ساله!</p>
					<Link className="link text-2xl" href='/courses'>بیشتر بدانید</Link>
			</div>
			<div className="flex flex-col flex-wrap w-full sm:w-[500px] sm:px-10 gap-5">
					<h1 className="ml-auto relative bottom-16 text-4xl text-center font-bold text-[rgb(219,102,0)]">کلاس های متنوع!</h1>
					<h1 className="mr-auto relative bottom-16 text-4xl text-center font-bold text-[rgb(219,102,0)]">زبان های متنوع!</h1>
			</div>
			<Image quality={1} className="md:left-36 bottom-24 relative md:size-[600px]" alt="" style={{objectFit:"contain"}} src={classImage}/>
		</div>
	</ShowOnView></div>
	<div className="bg-teal-200 w-full py-10"><ShowOnView>
		<BannerShowcase n={4} className="h-[432px] mx-auto text-teal-200">
			<ClassShopList t={0}/>
		</BannerShowcase>
	</ShowOnView></div>
	
	<div className="bg-teal-200 w-full"><ShowOnView>
		<div className="min-m-5 mx-auto flex items-center justify-evenly pb-5 px-6 rounded-2xl border-solid mt-36 max-h-[600px] border-4 shadow-md flex-col-reverse  bg-[rgb(150,255,181)] border-[rgb(95,230,135)]">
			<div className="flex flex-col w-full items-center flex-wrap gap-5">
				<p className="text-lg ">ترجمه انواع متون، به زبان های انگلیسی، فرانسوی، آلمانی و ترکی، یا بالعکس!</p>
				<p className="text-lg ">ترجمه های عالی برای مقالات علمی و مدارک تحصیلی!</p>
				<Link className="link text-2xl" href='/translation'>بیشتر بدانید</Link>
			</div>
				<h1 className="text-4xl font-bold text-[#299900] bottom-16 relative">ترجمه حرفه ای!</h1>
			<Image quality={1} className="md:left-36 bottom-24 relative md:size-[600px]" alt="" style={{objectFit:"contain"}} src={translationImage}/>
		</div>
	</ShowOnView></div>
	<div className="bg-teal-200 w-full py-10"><ShowOnView>
		<BannerShowcase n={4} className="h-[432px] mx-auto text-teal-200">
			<ClassShopList t={1}/>
		</BannerShowcase>
	</ShowOnView></div>
	</>)
}