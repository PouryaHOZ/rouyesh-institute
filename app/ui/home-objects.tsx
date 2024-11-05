import {ShowOnView} from '@/app/lib/clientFunc';
//import {ClassShopList} from '@/app/ui/class-shop-list';
//import {BannerShowcase} from '@/app/ui/banner-showcase';
import Link from 'next/link';
import ImageShowcase from '@/app/ui/image-showcase';

import {homeImgListA} from '@/app/lib/placeholder-data'
import { StaticImageData } from 'next/image';

export function IntroductionBanner({
	className, children, imgSrc, id
}:{
	className:string, children: React.ReactNode, imgSrc: StaticImageData[], id:number
}){
	return(<div className={"flex items-center justify-between py-10 px-12 rounded-2xl border-solid min-h-96 border-4 w-full "+ className + (id%2==1?' flex-col md:flex-row': ' flex-col-reverse md:flex-row-reverse')}>
		<div className="flex flex-col w-full items-center flex-wrap gap-5">{children}
		</div>
		<ImageShowcase src={imgSrc}/>
	</div>)
}

export function HomeTopFloatingTexts(){
	const floatingTexts =["Hello","Hallo","Salut","السلام علیکم"];
	return (<>{floatingTexts.map((e,i)=>{
			return (<ShowOnView key={"p"+(i+1)} id={"p"+(i+1)}>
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
	<ShowOnView id="b211">
			<IntroductionBanner id={1} imgSrc={homeImgListA} className=" bg-[rgb(255,236,216)] border-[rgb(255,209,169)]">
					<h1 className="text-3xl text-center font-bold text-[rgb(219,102,0)]">کلاس های متنوع! زبان های متنوع!</h1>
					<p className="text-lg text-center">آموزش زبان های انگلیسی، فرانسه، آلمانی، ترکی!</p>
					<p className="text-lg text-center">اساتید مجرب، سابقه چندین و چند ساله!</p>
					<Link className="link text-2xl" href='/courses'>بیشتر بدانید</Link>
			</IntroductionBanner>
			
	</ShowOnView>
	{/*<ShowOnView id="b212">
		<BannerShowcase xJump={320} n={4} className="h-[432px] mx-auto text-white">
			<ClassShopList t={0}/>
		</BannerShowcase>
	</ShowOnView>*/}
	<ShowOnView id="b221">
		<IntroductionBanner id={2} imgSrc={homeImgListA} className=" bg-[rgb(150,255,181)] border-[rgb(95,230,135)]">
			<h1 className="text-3xl font-bold text-[#299900]">ترجمه حرفه ای!</h1>
			<p className="text-lg">ترجمه انواع متون، به زبان های انگلیسی، فرانسوی، آلمانی و ترکی، یا بالعکس!</p>
			<p className="text-lg">ترجمه های عالی برای مقالات علمی و مدارک تحصیلی!</p>
			<Link className="link text-2xl" href='/translation'>بیشتر بدانید</Link>
		</IntroductionBanner>
	</ShowOnView>
	{/*<ShowOnView id="b222">
		<BannerShowcase xJump={320} n={4} className="h-[432px] mx-auto text-white">
			<ClassShopList t={1}/>
		</BannerShowcase>
	</ShowOnView>*/}
	</>)
}