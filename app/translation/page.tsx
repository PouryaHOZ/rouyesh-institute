import {ShowOnView} from '@/app/lib/clientFunc';
import {BannerShowcase} from '@/app/ui/banner-showcase'
import {InsightsOverTransition} from "@/app/lib/placeholder-data"
import InsightCommentBox from '@/app/ui/insight-comment';
import {ChevronDownIcon} from '@heroicons/react/24/outline'
import Link from 'next/link'
import RequestForm from '@/app/ui/translation/request-form';
import {IntroductionBanner} from '@/app/ui/home-objects'
import {translationDocumentsImgListPrev,translationCertificatesImgListPrev} from '@/app/lib/placeholder-data'
import { Metadata } from 'next';

export const metadata: Metadata = {
    title:"ترجمه",
	description: "خدمات ترجمه حرفه‌ای آموزشگاه رویش در ساوه! ترجمه دقیق و روان متون انگلیسی با بهترین کیفیت. از مقالات علمی تا اسناد تجاری، ما به شما کمک می‌کنیم تا ارتباطات خود را به صورت بی‌نقص برقرار کنید. همین حالا سفارش دهید و از خدمات سریع و مطمئن ما بهره‌مند شوید!",
    keywords: 'ترجمه انگلیسی, خدمات ترجمه, ترجمه متون, ترجمه مقاله, ترجمه اسناد, ترجمه تخصصی, ترجمه در ساوه, ترجمه سریع, ترجمه دقیق, خدمات ترجمه انگلیسی',
};

export default function Translation (){
    return(<><ShowOnView><h1 className="font-bold mt-10 text-2xl sm:text-3xl text-center border-8 py-6 rounded-xl shadow-md container mx-auto border-red-400 bg-red-200">سابقه درخشان - ترجمه حرفه ای - کادر حرفه ای</h1></ShowOnView>
        <ShowOnView><RequestForm/></ShowOnView>
        <ShowOnView><div className="w-fit mx-auto mt-5"><Link href="/translation/examples" className="link text-2xl">مشاهده نمونه کارها!</Link></div></ShowOnView>
        <ShowOnView><p className="absolute bottom-10 opacity-50 right-1/2 translate-x-1/2 w-fit text-center text-xl font-bold flex flex-col items-center">ادامه صفحه پایین<ChevronDownIcon className="size-16"/></p></ShowOnView>
        <ShowOnView><IntroductionBanner id={1} className=" bg-amber-50 border-amber-400" imgSrc={translationDocumentsImgListPrev}>
            <h1 className="text-3xl font-bold text-amber-500">ترجمه حرفه ای اسناد و مقالات!</h1>
            <p className="text-xl" >ترجمه به زبان های فرانسوی، انگلیسی، ترکی و آلمانی، یا برعکس!</p>
            <p className="text-xl" >با تجربه چندین ساله!</p>
        </IntroductionBanner></ShowOnView>
        <ShowOnView><IntroductionBanner id={2} className=" bg-emerald-50 border-emerald-400" imgSrc={translationCertificatesImgListPrev}>
            <h1 className="text-3xl font-bold text-emerald-500">ترجمه معتبر انواع مدارک!</h1>
            <p className="text-xl" >ترجمه به زبان های فرانسوی، انگلیسی، ترکی و آلمانی، یا برعکس!</p>
            <p className="text-xl" >دارای سابقه و نمونه کار فراوان</p>
        </IntroductionBanner></ShowOnView>

        <ShowOnView><div className="container pb-4  flex flex-col items-center border-8 border-sky-400 bg-sky-200 mx-auto rounded-3xl shadow-lg mb-10">
            <h1 className="rounded-3xl bg-sky-400 relative -top-8 text-3xl font-bold px-6 py-3 w-fit">حس خوب رضایت!</h1>
            <BannerShowcase n={5} className=' text-sky-200'>
                <div className="flex items-center justify-center gap-4">{InsightsOverTransition.map((n,i)=>{
                    return <InsightCommentBox key={"insight-box-"+i} box={n}/>
                })}</div>
            </BannerShowcase>
        </div></ShowOnView>
    </>)
}