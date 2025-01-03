import Image from 'next/image'
import grassImage from '@/public/img/aboutus/grass-faded.jpg'
import rouyeshLogo from '@/public/img/Rouyesh Logo.png'
import franceFlag from "@/public/icon/france.svg"
import germanyFlag from "@/public/icon/germany.svg"
import turkeyFlag from "@/public/icon/turkey.svg"
import usFlag from "@/public/icon/united-states.svg"
import trophyPrizeMedalIcon from '@/public/icon/trophy-prize-medal.svg'
import smilingFaceWithHeartEyesIcon from '@/public/icon/smiling-face-with-heart-eyes.svg'
import magnifierIcon from '@/public/icon/magnifier.svg'
import rocketImage from "@/public/img/aboutus/rocket.png"
import { teachersList } from '../lib/placeholder-data'
import { BannerShowcase } from '../ui/banner-showcase'
import checkmarkIcon from '@/public/icon/checkmark.svg'
import noProfile from "@/public/img/noprofile.svg"
import academicCapIcon from "@/public/icon/academic-cap-color.svg"
import dartTargetImage from "@/public/img/aboutus/dart-target.png"
import translationImage from "@/public/img/translation/photo_1_2025-01-01_13-42-50.jpg"
import Link from 'next/link'
import VideoPlayer from '../ui/video-player'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title:"درباره ما",
	description: "آموزشگاه رویش، جایی برای یادگیری و پیشرفت! تدریس زبان‌های انگلیسی، آلمانی، فرانسوی و ترکی استانبولی. خدمات ترجمه انگلیسی با کیفیت عالی. به هدف‌های علمی و شغلی‌تان نزدیک‌تر شوید. در کنار ما رشد کنید!",
};

function InsightCommentBox({box}:{box:any}){
    const {profile, name, position, details} = box;
    return(<div className="flex flex-col justify-center text-black w-48 sm:w-64 items-center shadow-lg h-fit p-4 rounded-2xl bg-gradient-to-tr from-cyan-100 to-blue-100 bg-opacity-25">
        <div className="flex flex-col items-center w-full justify-evenly">
            <Image quality={10} className="size-24 shadow-lg rounded-full" src={profile} alt=''/>
            <div className="flex flex-col">
                <h1 className="font-bold text-xl sm:text-2xl">{name}</h1>
                <h2 className="font-bold text-slate-700 text-lg">{position}</h2>
                <h2 className="font-bold text-emerald-800 text-2xl sm:text-3xl font-khodkar">{details}</h2>
            </div>
        </div>
    </div>)
}

export default function Aboutus(){
    const newMethodsVideoA = {
        controls: true,
        autoplay: false,
        muted:false,
        loop:true,
        Children:[
            'controlBar',
        ],
        controlBar:{
            children:[
                'muteToggle',
                'fullscreenToggle',
            ]
        },
        preload: false,
        sources: [{
          src: '/video/1.mp4',
          type: 'video/mp4'
        }]
    };
    const newMethodsVideoB = {
        controls: true,
        autoplay: false,
        muted:false,
        loop:true,
        Children:[
            'controlBar',
        ],
        controlBar:{
            children:[
                'muteToggle',
                'fullscreenToggle',
            ]
        },
        preload: false,
        sources: [{
          src: '/video/8.mp4',
          type: 'video/mp4'
        }]
    };
    const newMethodsVideoC = {
        controls: true,
        autoplay: false,
        muted:false,
        loop:true,
        Children:[
            'controlBar',
        ],
        controlBar:{
            children:[
                'muteToggle',
                'fullscreenToggle',
            ]
        },
        preload: false,
        sources: [{
          src: '/video/5.mp4',
          type: 'video/mp4'
        }]
    };
    const translationVideo = {
        controls: true,
        autoplay: true,
        muted:true,
        loop:true,
        Children:[
            'controlBar',
        ],
        controlBar:{
            children:[
                'muteToggle',
            ]
        },
        preload: 'auto',
        sources: [{
          src: '/video/13.mp4',
          type: 'video/mp4'
        }]
    };
    return(<div className="flex flex-col gap-32 text-slate-700 bg-slate-50 justify-center pb-24">
        <div className="bg-slate-50">
        <Image quality={1} loading='eager' fetchPriority='high' className="size-64 sm:size-96 absolute right-1/2 translate-x-1/2"src={rouyeshLogo} alt=""/>
            <Image quality={20} loading='eager' fetchPriority='high' className="h-96 w-full object-cover lg:h-auto" src={grassImage} alt=""/>
            
        </div>
        <div className="flex text-4xl flex-col w-full px-5 md:px-0 md:w-4/5 mt-24 text-center items-center mx-auto">
            <div className="w-96 sm:w-[500px] flex flex-col">
            <p className="font-bold text-cyan-700 ml-auto">آموزشگاه پسرانه رویش</p>
            <p className="font-bold text-pink-700 mr-auto">دخترانه شکوه دانش</p></div>
            <p className="font-bold text-emerald-700 mx-auto text-xl md:text-2xl mt-10 lg:text-nowrap"><span className="font-khodkar text-4xl text-yellow-500">پیشرو</span> در آموزش زبان‌های خارجی با فضایی <span className="font-bziba text-4xl text-red-500 border-b-2 border-red-500 border-dashed">حرفه‌ای</span> و متناسب برای شما عزیزان</p>
        </div>
        <div className="flex flex-col gap-24">
        <p className="font-bold text-2xl lg:text-4xl text-center flex gap-5 items-center sm:items-end text-wrap sm:text-nowrap mx-auto sm:flex-wrap sm:flex-row flex-col justify-center"><span className="flex gap-1 items-end"><Image quality={10} className="size-12" src={trophyPrizeMedalIcon} alt=""/>با بیش از <span className="text-yellow-500 flex gap-1 font-khodkar text-6xl items-end flex-wrap">30 سال<Image quality={10} className="size-12" src={smilingFaceWithHeartEyesIcon} alt=""/></span></span> <span className="sm:text-nowrap">تجربه موفق در آموزش زبان‌های خارجه!</span></p>
        <div className="flex flex-col w-full px-5 lg:px-0 lg:w-3/4 mx-auto"><div className="flex font-bold justify-between gap-10 flex-wrap w-full text-3xl text-center mx-auto">
            <p className="flex gap-4 items-end">آلمانی <Image quality={10} className="size-10" src={germanyFlag} alt=""/></p>
            <p className="flex gap-4 items-end">ترکی <Image quality={10} className="size-10" src={turkeyFlag} alt=""/></p>
            <p className="flex gap-4 items-end">انگلیسی <Image quality={10} className="size-10" src={usFlag} alt=""/></p>
            <p className="flex gap-4 items-end">فرانسوی <Image quality={10} className="size-10" src={franceFlag} alt=""/></p>
        </div></div>
        <div className="w-96 lg:w-fit rounded-2xl shadow-lg my-20 overflow-clip mx-auto"><VideoPlayer className="mx-auto size-96" options={newMethodsVideoC}/></div>
        </div>
        <div className="flex text-2xl lg:text-4xl flex-col w-full px-5 lg:w-3/4 text-center mx-auto">
            <p className="font-bold text-slate-700 ml-auto">کلاس‌های خصوصی و <span className="text-yellow-500 font-morvarid text-5xl font-normal">تضمینی</span> ما</p>
            <p className="font-bold text-slate-700 mr-auto">با متدهای <span className="text-red-500 font-bziba text-6xl">نوین</span> و آموزشی <span className="text-emerald-500 font-khodkar text-6xl font-normal">منحصربه‌فرد</span></p>
            <div className="flex justify-evenly flex-wrap">
            <div className="w-96 rounded-2xl shadow-lg my-20 overflow-clip mx-auto"><VideoPlayer className="size-96 mx-auto" options={newMethodsVideoA}/></div>
            <div className="w-96 rounded-2xl shadow-lg my-20 overflow-clip mx-auto"><VideoPlayer className="size-96 mx-auto" options={newMethodsVideoB}/></div>
            </div>
            <p className="font-bold text-slate-700 mx-auto">شما را به سطحی از تسلط می رساند که خودتان باور نخواهید کرد!</p>
            <Image quality={10} src={rocketImage} alt="" className="size-96 mx-auto"/>
        </div>
        <div className="flex text-4xl flex-col w-full px-5 sm:w-3/4 gap-24 text-center mx-auto">
            <p className="font-bold text-emerald-700 ml-auto">با اساتید خبره و با تجربه ما آشنا شوید!</p>
            <div className="flex flex-col items-center justify-center border-8 border-cyan-600 py-5 text-center w-full mx-auto bg-gradient-to-tr from-cyan-100 to-cyan-50 rounded-2xl">
                <BannerShowcase className="text-cyan-50 w-[90%] h-fit" n={5}>{teachersList.map((e,i)=>{
                    return <InsightCommentBox key={'insight-comment-box-'+i} box={e}/>
                })}</BannerShowcase></div>
        </div>
        <div className="flex text-2xl lg:text-4xl flex-col sm:w-3/4 gap-16 text-center mx-auto">
            <p className="font-bold text-emerald-700 mx-auto flex gap-2 sm:flex-row flex-col flex-wrap justify-center items-center"><Image quality={10} src={checkmarkIcon} alt="" className="size-24"/>ارائه خدمات ترجمه، تحت عنوان <span className="text-red-500 text-4xl font-bold">دارالترجمه ادیب</span></p>
            <div className="flex lg:flex-row flex-col gap-10 lg:gap-0 items-center">
            <p className="font-bold text-rose-700 lg:ml-auto flex gap-2 text-wrap items-center"><Image quality={10} src={magnifierIcon} alt="" className="size-20"/>با دقت و تخصص بالا!</p>
            <Image quality={10} src={translationImage} alt="" className="w-96 mx-auto rounded-2xl shadow-lg"/>
            <p className="font-bold text-indigo-700 lg:mr-auto flex gap-2 text-wrap items-center">از انگلیسی به فارسی و بالعکس!</p></div>
            <div className="flex flex-col gap-0"><p className="font-bold text-yellow-500 mx-auto flex flex-wrap justify-center gap-2 items-center"><Image quality={10} src={academicCapIcon} alt="" className="size-16"/>تحت نظر استاد <span className="text-6xl font-bziba pb-6 text-indigo-500 border-indigo-500 border-dashed border-b-2">مریم مهدوی!</span></p>
            <div className="flex"><Image quality={10} src={dartTargetImage} alt="" className="md:size-64 size-48 md:mt-16 sm:mt-24 mt-0 right-0 sm:right-0 lg:right-auto absolute mr-auto"/><Image quality={10} src={noProfile} alt="" className="size-96 rounded-full mx-auto"/></div></div>
            <p className="font-bold text-slate-500 mx-auto">با رعایت استانداردهای بین المللی، ترجمه ای دقیق و معتبر ارائه می دهیم</p>
            <div className="flex lg:flex-row flex-col-reverse gap-10 items-center">
                <Link href="/translation" className="rounded-3xl text-2xl absolute font-bold px-4 py-2 bg-cyan-400 ml-auto">مشاهده نمونه کارها!</Link>
                <div className="w-96 rounded-2xl shadow-lg my-20 overflow-clip mx-auto"><VideoPlayer className="w-96 h-[683px] mx-auto" options={translationVideo}/></div>
            </div>
        </div>
    </div>)
}