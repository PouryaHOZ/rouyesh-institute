import {ShowOnView} from '@/app/lib/clientFunc';
import {ClassShopList} from '@/app/ui/class-shop-list';
import {BannerShowcase} from '@/app/ui/banner-showcase'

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
			<div className="flex flex-col flex-wrap gap-5 w-full bg-[rgb(255,236,216)] py-10 px-12 rounded-2xl border-solid h-fit w-full border-[rgb(255,209,169)] border-4 w-fit">
					<h1 className="text-3xl text-center font-bold text-[rgb(219,102,0)]">کلاس های متنوع! زبان های متنوع!</h1>
					<p className="text-lg text-center">آموزش زبان های انگلیسی، فرانسه، آلمانی، عربی!</p>
					<p className="text-lg text-center">اساتید مجرب، سابقه چندین و چند ساله!</p>
			</div>
	</ShowOnView>
		<ShowOnView id="b212">
			<BannerShowcase t="0" xJump="320" n="4" className="h-[432px] mx-auto text-white">
				<ClassShopList t='0'/>
			</BannerShowcase>
		</ShowOnView>
		<ShowOnView id="b221">
		<div className="flex flex-col gap-5 items-center bg-[rgb(150,255,181)] p-6 px-12 rounded-2xl border-solid border-[rgb(95,230,135)] border-4">
				<h1 className="text-3xl font-bold text-[#299900]">ترجمه حرفه ای!</h1>
				<p className="text-lg">ترجمه انواع متون، به زبان های انگلیسی، فرانسوی، آلمانی و عربی، یا بالعکس!</p>
				<p className="text-lg">ترجمه های عالی برای مقالات علمی و مدارک تحصیلی!</p>
		</div>
		</ShowOnView>
		<ShowOnView id="b222">
			<BannerShowcase t="1" xJump="320" n="4" className="h-[432px] mx-auto text-white">
				<ClassShopList t='1'/>
			</BannerShowcase>
		</ShowOnView>
	</>)
}