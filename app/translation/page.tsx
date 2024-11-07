import PosterA from '@/public/img/Transition Main Poster A.png'
import Image from 'next/image'
import {ShowOnView} from '@/app/lib/clientFunc';
import {BannerShowcase} from '@/app/ui/banner-showcase'
import {InsightsOverTransition} from "@/app/lib/placeholder-data"
import InsightCommentBox from '@/app/ui/insight-comment';
import {ChevronDownIcon} from '@heroicons/react/24/outline'
import Link from 'next/link'
import RequestForm from '@/app/ui/translation/request-form';
import {IntroductionBanner} from '@/app/ui/home-objects'
import {translationDocumentsImgListPrev,translationCertificatesImgListPrev} from '@/app/lib/placeholder-data'

export default function Translation (){
    return(<><ShowOnView id="b11"><h1 className="font-bold mt-10 text-4xl text-center border-8 py-6 rounded-xl shadow-md container mx-auto border-red-400 bg-red-200">سابقه درخشان - ترجمه حرفه ای - کادر حرفه ای</h1></ShowOnView>
        <ShowOnView id="b12"><RequestForm/></ShowOnView>
        <ShowOnView id="b13"><div className="w-fit mx-auto mt-5"><Link href="/translation/examples" className="link text-2xl">مشاهده نمونه کارها!</Link></div></ShowOnView>
        <ShowOnView id="b14"><p className="absolute bottom-10 opacity-50 right-1/2 translate-x-1/2 w-fit text-center text-xl font-bold flex flex-col items-center">ادامه صفحه پایین<ChevronDownIcon className="size-16"/></p></ShowOnView>

        <ShowOnView id="b21"><Image className="mt-36 container mx-auto w-4/5" src={PosterA} alt="ترجمه انواع اسناد به زبان دلخواه، یا با فارسی!"/></ShowOnView>
        <ShowOnView id="b22"><IntroductionBanner id={1} className=" bg-amber-50 border-amber-400" imgSrc={translationDocumentsImgListPrev}>
            <h1 className="text-3xl font-bold text-amber-500">ترجمه حرفه ای اسناد و مقالات!</h1>
            <p className="text-xl" >ترجمه به زبان های فرانسوی، انگلیسی، ترکی و آلمانی، یا برعکس!</p>
            <p className="text-xl" >با تجربه چندین ساله!</p>
            <Link className="text-2xl link" href="/translation/examples">نمونه کارهای بیشتر!</Link>
        </IntroductionBanner></ShowOnView>
        <ShowOnView id="b23"><IntroductionBanner id={2} className=" bg-emerald-50 border-emerald-400" imgSrc={translationCertificatesImgListPrev}>
            <h1 className="text-3xl font-bold text-emerald-500">ترجمه معتبر انواع مدارک!</h1>
            <p className="text-xl" >ترجمه به زبان های فرانسوی، انگلیسی، ترکی و آلمانی، یا برعکس!</p>
            <p className="text-xl" >دارای سابقه و نمونه کار فراوان</p>
            <Link className="text-2xl link" href="/translation/examples">نمونه کارهای بیشتر!</Link>
        </IntroductionBanner></ShowOnView>

        <ShowOnView id="b31"><div className="container pb-4  flex flex-col items-center border-8 border-sky-400 bg-sky-200 mx-auto rounded-3xl shadow-lg mb-10">
            <h1 className="rounded-3xl bg-sky-400 relative -top-8 text-3xl font-bold px-6 py-3 w-fit">حس خوب رضایت!</h1>
            <BannerShowcase n={5} className=' text-sky-200'>
                <div className="flex items-center justify-center gap-4">{InsightsOverTransition.map((n,i)=>{
                    return <InsightCommentBox key={"insight-box-"+i} box={n}/>
                })}</div>
            </BannerShowcase>
        </div></ShowOnView>
    </>)
}