import Image from "next/image";
import {useEffect} from "react";
import {ShowOnView} from '@/app/lib/clientFunc';
import classroomImg from '@/public/img/classroom.jpeg'
import {HomeTopFloatingTexts, IntroductionBanners} from '@/app/ui/home-objects'

export default function Home() {
	const colorL = [0]
  return (<>
	<ShowOnView id="b1">
	<div className="h-[600px] home-first-banner-shade overflow-clip">
		<Image className="absolute h-[600px]" src={classroomImg}
			style={{ objectFit: "cover", objectPosition: "center -70px"}} alt=""/>
		<div>
			<p style={{animation:"home-top-color-changing-text 5s infinite ease-in"}} className="backdrop-blur-sm w-fit duration-2 relative pt-5 mx-auto text-2xl rounded-2xl font-bold">رویش استعدادهای زبان</p>
			<div className="flex justify-evenly flex-wrap w-full absolute top-80 gap-20">
				<HomeTopFloatingTexts/>
			</div>
		</div>
	</div>
	</ShowOnView>
	<div className="mt-36 mx-4 mb-10 flex flex-col flex-wrap gap-10">
		<IntroductionBanners/>
	</div>
  </>);
}
