import PosterA from '@/public/img/Transition Main Poster A.png'
import Image from 'next/image'
import {ShowOnView} from '@/app/lib/clientFunc';
import {BannerShowcase} from '@/app/ui/banner-showcase'
import {InsightsOverTransition} from "@/app/lib/placeholder-data"
import InsightCommentBox from '@/app/ui/insight-comment';
import {ChevronDownIcon} from '@heroicons/react/24/outline'
import Link from 'next/link'

export default function Translation (){
    return(<><ShowOnView id="b11"><h1 className="font-bold mt-10 text-4xl text-center border-8 py-6 rounded-xl shadow-md container mx-auto border-red-400 bg-red-200">سابقه درخشان - ترجمه حرفه ای - کادر حرفه ای</h1></ShowOnView>
        <ShowOnView id="b12"><div className="flex flex-col gap-2 container mx-auto mt-10">
            <h1 className="w-fit pb-2 border-b-2 shadow-sm border-pink-300 font-bold text-2xl">درخواست ترجمه</h1>
            <form className="flex items-stretch flex-col flex-wrap gap-5 bg-pink-200 rounded-xl shadow-lg p-5 text-lg">
                <div className="flex flex-wrap gap-5 justify-center">
                <select name="TranslationChoice" className="bg-white border-4 border-pink-400 rounded-2xl py-2 px-4 shadow-md hover:bg-pink-50 focus:ring focus:ring-pink-300">
                    <option value="0">ترجمه اسناد</option>
                    <option value="1">ترجمه مدارک</option>
                    <option value="2">ترجمه مقالات</option>
                    <option value="3">ترجمه غیره</option>
                </select>
                <label> ترجمه از: <select name="TranslateFrom" className="bg-white border-4 border-pink-400 rounded-2xl py-2 px-4 shadow-md hover:bg-pink-50 focus:ring focus:ring-pink-300">
                    <option selected value="0">انگلیسی</option>
                    <option value="1">ترکی</option>
                    <option value="2">آلمانی</option>
                    <option value="3">فرانسوی</option>
                    <option value="4">فارسی</option>
                </select></label>
                <label> ترجمه به: <select name="TranslateTo" className="bg-white border-4 border-pink-400 rounded-2xl py-2 px-4 shadow-md hover:bg-pink-50 focus:ring focus:ring-pink-300">
                    <option value="0">انگلیسی</option>
                    <option value="1">ترکی</option>
                    <option value="2">آلمانی</option>
                    <option value="3">فرانسوی</option>
                    <option selected value="4">فارسی</option>
                </select></label>
                <button className="bg-white hover:bg-pink-50 py-2 px-4 border-pink-400 border-4 rounded-2xl shadow-md focus:ring focus:ring-pink-300" type='submit'>ارسال</button>
                </div>
                <textarea name="description" placeholder="توضیحات" className="bg-white hover:bg-pink-50 py-2 px-4 border-pink-400 border-4 rounded-2xl shadow-md accent-pink-300"></textarea>
            </form>
        </div></ShowOnView>
        <ShowOnView id="b13"><div className="w-fit mx-auto mt-5"><Link href="/translation/examples" className="link text-2xl">مشاهده نمونه کارها!</Link></div></ShowOnView>
        <ShowOnView id="b14"><ChevronDownIcon className="mx-auto mt-24 mb-10 size-16"/></ShowOnView>
        <ShowOnView id="b21"><Image className="mt-20 container mx-auto w-4/5" src={PosterA} alt="ترجمه انواع اسناد به زبان دلخواه، یا با فارسی!"/></ShowOnView>
        <ShowOnView id="b22"><div></div></ShowOnView>
        <ShowOnView id="b31"><div className="container flex flex-col items-center border-8 border-sky-400 bg-sky-200 mx-auto rounded-3xl shadow-lg">
            <h1 className="rounded-3xl bg-sky-400 relative -top-8 text-3xl font-bold px-6 py-3 w-fit">حس خوب رضایت!</h1>
            <BannerShowcase xJump={424} n={5} className='h-[250px] text-sky-200'>
                <div className="flex items-center">{InsightsOverTransition.map((n,i)=>{
                    return <InsightCommentBox key={"insight-box-"+i} box={n}/>
                })}</div>
            </BannerShowcase>
        </div></ShowOnView>
    </>)
}