import {DropdownList,
     BannerShowcaseItem,
     CommentOverInstitute,} from '@/app/lib/definitions';

export const navBttnList: DropdownList = [
    {
        title:"دوره ها",
        type: true,
        children:[{
            title:"انگلیسی",
            href:"courses?lang=english",
        },{
            title:"فرانسوی",
            href:"courses?lang=french",
        },{
            title:"ترکی",
            href:"courses?lang=turkish",
        },{
            title:"آلمانی",
            href:"courses?lang=german",
        }
        ]
    }, {
        title:"ترجمه",
        type: true,
        children:[{
            title:'ترجمه اسناد',
            href:'/translation?for=documents',
        },{
            title:'ترجمه مدارک',
            href:'/translation?for=certificates',
        },{
            title:'ترجمه مقالات',
            href:'/translation?for=articles',
        },{
            title:'ترجمه های اختصاصی دیگر',
            href:'/translation?for=request'
        }
        ]
    }/*, {
        title:"درباره ما",
        type: false,
        href:"َ/aboutus",
    }, {
        title:"تماس با ما",
        type: false,
        href:"/contactus",
    },{
        title:"وبلاگ",
        type: false,
        href:"/blog",
    }*/
];

export const bannerShowcaseList: BannerShowcaseItem[][] = [[
    {
        title:"انگلیسی",
        features:[
            "آموزش کامل گرامر",
            "مکالمه، خصوصی یا عمومی به انتخاب خود",
            "آمادگی برای آیلتس و تافل",
            "آنلاین یا حضوری، به انتخاب خود",
            "به صرفه و ارزان، در عین کیفیت و کارایی"
        ],
        href:'/courses?lang=english',
    },{
        title:"ترکی",
        features:[
            "آموزش کامل قواعد و اصول",
            "مکالمه با لحجه ترکی استانبولی",
            "آنلاین یا حضوری، به انتخاب خود",
            "به صرفه و ارزان، در عین کیفیت و کارایی"
        ],
        href:'/courses?lang=turkish',
    },{
        title:"فرانسوی",
        features:[
            "آموزش کامل گرامر و قواعد",
            "مکالمه با لحجه های کانادایی یا فرانسه",
            "آنلاین یا حضوری، به انتخاب خود",
            "به صرفه و ارزان، در عین کیفیت و کارایی"
        ],
        href:'/courses?lang=french',
    },{
        title:"آلمانی",
        features:[
            "آموزش کامل قواعد و اصول",
            "مکالمه، خصوصی یا عمومی به انتخاب خود",
            "آنلاین یا حضوری، به انتخاب خود",
            "به صرفه و ارزان، در عین کیفیت و کارایی"
        ],
        href:'/courses?lang=german',
    },
    ],[
        {
        title:"انگلیسی",
        features:[
            "ترجمه با کیفیت و معتبر",
            "ترجمه انواع اسناد",
            "ترجمه انواع مقالات و نامه ها و مدارک تحصیلی",
            "با کمک مترجمین خبره و توانمند",
        ],
        href:'/translation?lang=english',
        },			{
        title:"فرانسوی",
        features:[
            "ترجمه با کیفیت و معتبر",
            "ترجمه انواع اسناد",
            "ترجمه انواع مقالات و نامه ها و مدارک تحصیلی",
            "با کمک مترجمین خبره و توانمند",
        ],
        href:'/translation?lang=french',
        },			{
        title:"ترکی",
        features:[
            "ترجمه با کیفیت و معتبر",
            "ترجمه انواع اسناد",
            "ترجمه انواع مقالات و نامه ها و مدارک تحصیلی",
            "با کمک مترجمین خبره و توانمند",
        ],
        href:'/translation?lang=turkish',
        },			{
        title:"آلمانی",
        features:[
            "ترجمه با کیفیت و معتبر",
            "ترجمه انواع اسناد",
            "ترجمه انواع مقالات و نامه ها و مدارک تحصیلی",
            "با کمک مترجمین خبره و توانمند",
        ],
        href:'/translation?lang=german',
        },
    ],
];

import noProfile from '@/public/img/noprofile.svg'
export const InsightsOverTransition: CommentOverInstitute[] = [
    {
        name:"محمدعلی نکونام",
        position:"دانشجو",
        comment:"از موسسه شما خیلی متشکرم! باکمک شما تونستم مقاله پایان نامه ام رو در سطح آکادمیک ترجمه کنم و اون رو به نشریات خارجی ارائه کنم!",
        profile:noProfile,
    },{
        name:"جواد طالبی",
        position:"حسابدار",
        comment:"خیلی از اسناد رو نمی تونستم به درستی ترجمه کنم، اما با کمک موسسه شما به راحتی تونستم!",
        profile:noProfile,
    },{
        name:"پوریا کریمی",
        position:"مدیر IT",
        comment:"چندتا از اسناد رو برای بررسی گرامر و سطح آکادمیک ترجمه به شما ارائه دادم. از نتیجه خیلی راضیم!",
        profile:noProfile,
    },{
        name:"زهرا خلیلی",
        position:"محقق، دکتری زیست شناسی",
        comment:"برای ترجمه بعضی از مقالات به فارسی به شما مراجعه کردم. خیلی مفید بود. ممنونم!",
        profile:noProfile,
    },{
        name:"مرضیه حسینی",
        position:"فوق لیسانس ریاضیات",
        comment:"نیاز به ترجمه بعضی مدارک برای مهاجرت داشتم. از کیفیت ترجمه راضیم. متشکرم!",
        profile:noProfile,
    }
]

export const InsightsOverCourses:CommentOverInstitute[] = [
    {
        name:"علیرضا خیابانی",
        position:"دانشجو صنایع",
        comment:"کلاس های خیلی خوبی برگذار کردید. خیلی در انگلیسی پیشرفت کردم و الان زبانم عالی شده. از موسسه شما متشکرم",
        profile:noProfile,
    },{
        name:"آرتین صبوحی",
        position:"فارغ التحصیل",
        comment:"موسسه خوبی دارید. از کلاسا راضیم. زبانم الان خیلی خوب شده و این رو مدیون معلم های خوبم هستم",
        profile:noProfile,
    },{
        name:"میثم خلیلی",
        position:"فارغ التحصیل",
        comment:"من کلاس فرانسه شرکت کردم. از استاد متشکرم، خیلی دلسوز و مفید بودند. ممنون از موسسه خوبتون",
        profile:noProfile,
    },{
        name:"زینب محمدی",
        position:"شاغل",
        comment:"چی بگم، کلاس هاتون عالی بود! خیلی ممنونم از معلم دلسوزمون که باعث پیشرفت ما شد!",
        profile:noProfile,
    },{
        name:"فریده نمازی",
        position:"محصل",
        comment:"من یک ساله این موسسه اومدم، و خیلی راضیم! نسبت به باقی موسسات که رفتم، حرفه ای ترند! متشکرم از موسسه خوبتون!",
        profile:noProfile,
    },
]

import eTeacherProfile from "@/public/img/165536352_134450888613996_2492544391835931474_n2.jpg"
export const teachersList = [
    {
        name:"استاد مهدی خیابانی",
        position:"مدرس فرانسوی",
        details:'فارغ التحصیل فرانسه!',
        profile:noProfile,
    },{
        name:"استاد حمدالله نمازی",
        position:"مدرس ترکی",
        details:'بیش از 20 سال تدریس!',
        profile:noProfile,
    },{
        name:"استاد مریم کریمیان",
        position:"مدرس آلمانی",
        details:'رتبه برتر کنکور زبان آلمانی',
        profile:noProfile,
    },{
        name:"استاد حسین همتی",
        position:"مدرس انگلیسی",
        details:'با بیش از 30 سال سابقه تدریس!',
        profile:eTeacherProfile,
    }
]
import imgAA from '@/public/img/courses/290221031_359602819654602_6996102942761902215_n.jpg'
import imgAB from '@/public/img/courses/290825083_1628439774193613_5607291426409119480_n.jpg'
import imgAC from '@/public/img/courses/299360065_1564325813982741_1742224814714303395_n.jpg'
import imgAD from '@/public/img/courses/454929514_3691852461036635_4726024220499265331_n.jpg'
import imgBA from '@/public/img/translation/119212568_635150630763972_7122480433714862558_n.jpg'
import imgBB from '@/public/img/translation/119657059_2933601790078142_7405603040970302038_n.jpg'
import imgBC from '@/public/img/translation/109731502_273780347246848_9106498025802495071_n.jpg'
import imgBD from '@/public/img/translation/115905285_128476872257447_5404238128588862964_n.jpg'

import { StaticImageData } from 'next/image';
export const homeImgListA: StaticImageData[] = [imgAA,
    imgAB,
    imgAC,
    imgAD,
]

export const homeImgListB: StaticImageData[] = [imgBA,
    imgBB,
    imgBC,
    imgBD,
]

import documentImgA from '@/public/img/translation/122395941_355129442263127_3387907609864178068_n.jpg'
import documentImgB from '@/public/img/translation/147571013_725622908321941_970610252254736015_n.jpg'
import documentImgC from '@/public/img/translation/220313471_518659869443579_5186922170624400228_n.jpg'
import documentImgD from '@/public/img/translation/109731502_273780347246848_9106498025802495071_n.jpg'
import documentImgE from '@/public/img/translation/115905285_128476872257447_5404238128588862964_n.jpg'
import documentImgF from '@/public/img/translation/119212568_635150630763972_7122480433714862558_n.jpg'

export const translationDocumentsImgListPrev: StaticImageData[] = [documentImgA,
    documentImgB,
    documentImgC,
    documentImgD,
    documentImgE,
    documentImgF,
]


import certificateImgA from '@/public/img/translation/235445247_171165991776635_8924889080708365687_n.jpg'
import certificateImgB from '@/public/img/translation/117621990_1256971431315357_3768819759970314399_n.jpg'
import certificateImgC from '@/public/img/translation/117961817_622254715087320_8083415095749552112_n.jpg'
import certificateImgD from '@/public/img/translation/118644013_2787847178115123_4757915038382311154_n.jpg'
import certificateImgE from '@/public/img/translation/119657059_2933601790078142_7405603040970302038_n.jpg'
import certificateImgF from '@/public/img/translation/212462834_194914639126861_3526390825046136752_n.jpg'
import certificateImgG from '@/public/img/translation/221477708_2997406370535730_3224987750764122166_n.jpg'
export const translationCertificatesImgListPrev: StaticImageData[] = [certificateImgA,
    certificateImgB,
    certificateImgC,
    certificateImgD,
    certificateImgE,
    certificateImgF,
    certificateImgG,
]

import coursesImgAA from '@/public/img/courses/454929514_3691852461036635_4726024220499265331_n.jpg'
import coursesImgAB from '@/public/img/courses/290221031_359602819654602_6996102942761902215_n.jpg'
import coursesImgAC from '@/public/img/courses/299360065_1564325813982741_1742224814714303395_n.jpg'
import coursesImgAD from '@/public/img/courses/454929514_3691852461036635_4726024220499265331_n.jpg'
export const coursesImgListAA: StaticImageData[] = [coursesImgAA,
    coursesImgAB,
    coursesImgAC,
    coursesImgAD,
]
export const coursesImgListCA: StaticImageData[] = [coursesImgAA,
        coursesImgAB]

import { dashboardNavBttnItem } from '@/app/lib/definitions'
import {UserCircleIcon, LanguageIcon, AcademicCapIcon, HomeIcon, ShoppingCartIcon} from '@heroicons/react/24/outline'
import { profile } from 'console';

export const dashboardNavBttnList: dashboardNavBttnItem[] = [
    {
        name:'داشبورد',
        href:'/dashboard',
        icon:HomeIcon,
    },{
        name:"دوره ها",
        href:"/dashboard/courses",
        icon:AcademicCapIcon,
    },{
        name:"ترجمه ها",
        href:"/dashboard/translations",
        icon:LanguageIcon,
    },{
        name:"پروفایل", 
        href:"/dashboard/profile",
        icon:UserCircleIcon,
    }
]

export const adminDashboardNavBttnList: dashboardNavBttnItem[] = [
    {
        name:'داشبورد',
        href:'/dashboard',
        icon:HomeIcon,
    },{
        name:"دوره ها",
        href:"/dashboard/courses",
        icon:AcademicCapIcon,
    },{
        name:"ترجمه ها",
        href:"/dashboard/translations",
        icon:LanguageIcon,
    },{
        name:"اعضا",
        href:"/dashboard/users",
        icon:UserCircleIcon,
    }
]

export const shopList = [{
    title:'حضوری',
    list:[{
        title:"آمادگی آیلتس",
        lang:1,
        price:'--',
    },{
        title:"آمادگی تافل",
        lang:1,
        price:'--',
    },{
        title:"مکالمه خصوصی",
        lang:1,
        price:'--',
    },{
        title:"مکالمه خصوصی",
        lang:2,
        price:'--',
    },{
        title:"مکالمه خصوصی",
        lang:3,
        price:'--',
    },{
        title:"مکالمه خصوصی",
        lang:4,
        price:'--',
    },{
        title:"کلاس گروهی",
        lang:1,
        price:'--',
    },{
        title:"کلاس گروهی",
        lang:2,
        price:'--',
    },{
        title:"کلاس گروهی",
        lang:3,
        price:'--',
    },{
        title:"کلاس گروهی",
        lang:4,
        price:'--',
    },{
        title:"کلاس خصوصی پیشرفته",
        lang:1,
        price:'--',
    },{
        title:"کلاس خصوصی پیشرفته",
        lang:2,
        price:'--',
    },{
        title:"کلاس خصوصی پیشرفته",
        lang:3,
        price:'--',
    },{
        title:"کلاس خصوصی پیشرفته",
        lang:4,
        price:'--',
    }]
},{
    title:"آنلاین",
    list:[{
        title:"آمادگی آیلتس",
        lang:1,
        price:'--',
    },{
        title:"آمادگی تافل",
        lang:1,
        price:'--',
    },{
        title:"مکالمه خصوصی",
        lang:1,
        price:'--',
    },{
        title:"مکالمه خصوصی",
        lang:2,
        price:'--',
    },{
        title:"مکالمه خصوصی",
        lang:3,
        price:'--',
    },{
        title:"مکالمه خصوصی",
        lang:4,
        price:'--',
    },{
        title:"کلاس گروهی",
        lang:1,
        price:'--',
    },{
        title:"کلاس گروهی",
        lang:2,
        price:'--',
    },{
        title:"کلاس گروهی",
        lang:3,
        price:'--',
    },{
        title:"کلاس گروهی",
        lang:4,
        price:'--',
    },{
        title:"کلاس خصوصی پیشرفته",
        lang:1,
        price:'--',
    },{
        title:"کلاس خصوصی پیشرفته",
        lang:2,
        price:'--',
    },{
        title:"کلاس خصوصی پیشرفته",
        lang:3,
        price:'--',
    },{
        title:"کلاس خصوصی پیشرفته",
        lang:4,
        price:'--',
    }]
}]