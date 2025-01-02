import { IntroductionBanner } from "@/app/ui/home-objects"
import {coursesImgListAA,coursesImgListCA,InsightsOverCourses} from '@/app/lib/placeholder-data'
import VideoPlayer from "../ui/video-player"
import { ShowOnView } from "../lib/clientFunc";
import Link from 'next/link'
import { BannerShowcase } from "../ui/banner-showcase";
import InsightCommentBox from "../ui/insight-comment";
import Promotion from "@/app/ui/promotion"
import { Metadata } from "next";

export const metadata: Metadata = {
    title:"دوره ها",
	description: "دوره‌های ویژه آموزشگاه رویش، برای هر سلیقه و نیاز! کلاس‌های خصوصی، گروهی و آنلاین در سراسر ایران. تدریس حرفه‌ای زبان‌های انگلیسی، آلمانی، فرانسوی و ترکی استانبولی. یادگیری سریع و مؤثر در دستان شماست! همین حالا دوره‌تان را انتخاب کنید و شروع به پیشرفت کنید!",
    keywords: 'دوره‌های آموزشی, کلاس‌های زبان, دوره زبان انگلیسی, دوره زبان آلمانی, دوره زبان فرانسوی, دوره زبان ترکی استانبولی, آموزش آنلاین, کلاس‌های خصوصی زبان, دوره‌های گروهی زبان, آموزش زبان در ساوه, دوره‌های تخصصی زبان, آموزش زبان آنلاین',
};

export default function Courses(){
    const Video1 = {
        controls: true,
        autoplay: false,
        preload: 'auto',
        fluid:true,
        sources: [{
          src: '/video/11.mp4',
          type: 'video/mp4'
        }]
      };
    return(<>
        <ShowOnView><h1 className="font-bold text-2xl sm:text-3xl mt-10 border-b-8 border-emerald-300 pb-2 mx-auto w-fit shadow-sm">زبان جدیدیت رو با اساتید حرفه ای یاد بگیر</h1></ShowOnView>

        <ShowOnView><IntroductionBanner id={1} imgSrc={coursesImgListAA} className="bg-sky-50 border-sky-200">
            <h1 className="text-3xl font-bold text-sky-600">کلاس های متنوع حضوری</h1>
            <p className="font-bold text-xl">با کیفیت و جذاب</p>
            <p className="font-bold text-xl">با اساتید باتجربه و حرفه ای</p>
        </IntroductionBanner></ShowOnView>
        <ShowOnView><div className="container mx-auto my-10 flex flex-col md:flex-row-reverse items-center justify-evenly gap-10 py-10 px-12 rounded-2xl border-solid min-h-96 border-4 w-full shadow-md bg-indigo-50 border-indigo-200">
		    <div className="flex flex-col w-fit items-center flex-wrap gap-5">
                <h1 className="text-3xl font-bold text-indigo-600">کلاس های خصوصی</h1>
                <p className="font-bold text-xl">با مکالمه حرفه ای!</p>
		    </div>
            <div className="size-full aspect-square md:size-96 border-2 shadow-md rounded-2xl overflow-clip"><VideoPlayer options={Video1}/></div>
        </div></ShowOnView>
        <ShowOnView><IntroductionBanner id={3} imgSrc={coursesImgListCA} className="bg-green-50 border-green-200">
            <h1 className="text-3xl font-bold text-green-600">کلاس های آنلاین</h1>
            <p className="font-bold text-xl">با تدریس حرفه ای و تضمینی</p>
            <p className="font-bold text-xl">و آزمون های کلاسی متعدد</p>
        </IntroductionBanner></ShowOnView>

        
        <Promotion><Link href="auth/login" className="flex flex-col container md:w-1/2 mx-auto border-4 border-amber-300 bg-white hover:bg-amber-50 focus:border-amber-400 focus:ring focus:ring-amber-50 focus:bg-amber-100 shadow-md rounded-2xl p-2">
            <p className="font-bold ml-auto text-xl">همین الان ثبت نام کنید</p>
            <p className="font-bold mr-auto text-xl">و چند جلسه اول را رایگان تماشا کنید!</p>
        </Link></Promotion>
        <ShowOnView><Link className="hover:bg-green-50 focus:ring focus:ring-green-200 focus:border-green-300 focus:bg-green-100 block mt-5 text-2xl font-bold border-4 border-green-200 bg-white px-5 py-2 mx-auto w-fit shadow-md rounded-2xl container" href="auth/login"><p>ثبت نام کنید!</p></Link></ShowOnView>

        <ShowOnView><div className="flex flex-col items-center border-8 border-yellow-400 pb-5 text-center bg-white rounded-2xl container mx-auto mt-16">
            <h1 className="border-8 border-yellow-400 font-bold w-fit bg-white px-16 py-2 text-3xl rounded-3xl relative bottom-8">حس خوب رضایت!</h1>
            <BannerShowcase className="text-white" n={5}>{InsightsOverCourses.map((e,i)=>{
            return <InsightCommentBox key={'insight-comment-box-'+i} box={e}/>
        })}</BannerShowcase></div></ShowOnView>
    </>)
}