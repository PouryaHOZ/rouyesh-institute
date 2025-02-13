import Image from "next/image";
import {ShowOnView} from '@/app/lib/clientFunc';
import classroomImg from '@/public/img/classroom.jpeg'
import {HomeTopFloatingTexts, IntroductionBanners} from '@/app/ui/home-objects'
import { Metadata } from "next";

export const metadata: Metadata = {
	description: "آموزشگاه رویش، جایی برای یادگیری و پیشرفت! تدریس زبان‌های انگلیسی، آلمانی، فرانسوی و ترکی استانبولی. خدمات ترجمه انگلیسی با کیفیت عالی. به هدف‌های علمی و شغلی‌تان نزدیک‌تر شوید. در کنار ما رشد کنید!",
};

export default function Home() {
  return (<div className="bg-sky-100">
	<ShowOnView>
	<div className="h-[600px] home-first-banner-shade overflow-clip">
		<Image loading="eager" fetchPriority="high" className="absolute w-screen h-[600px]" quality={20} height={600} src={classroomImg}
			style={{ objectFit: "cover", objectPosition: "center -70px"}} alt=""/>
		<div>
			<p className="backdrop-blur-sm text-white w-fit duration-2 relative pt-5 mx-auto text-2xl sm:text-3xl rounded-2xl font-bold">آموزشگاه پسرانه رویش | دخترانه شکوه دانش</p>
			<p style={{animation:"home-top-color-changing-text 5s infinite ease-in"}} className="backdrop-blur-sm w-fit duration-2 relative pt-5 mx-auto text-2xl rounded-2xl font-bold">رویش استعدادهای زبان</p>
			<div className="flex justify-evenly flex-wrap w-full absolute top-80 gap-20">
				<HomeTopFloatingTexts/>
			</div>
		</div>
	</div>
	</ShowOnView>
	<div className="pt-24 flex flex-col flex-wrap container mx-auto">
		<IntroductionBanners/>
	</div>
  </div>);
}
