import {DropdownList,
     BannerShowcaseItem,
     CommentOverInstitute,} from '@/app/lib/definitions';

export const navBttnList: DropdownList = [
    {
        title:"دوره ها",
        type: true,
        children:[{
            title:"انگلیسی",
            children:[
                {
                    title:"Speaking",
                    href:"courses/english/speaking",
                },{
                    title:"Writing",
                    href:"courses/english/writing",
                },{
                    title:"Listening",
                    href:"courses/english/listening",
                },{
                    title:"کلاس های جامع",
                    href:"courses/english/all-in-one",
                },{
                    title:"کلاس های خصوصی",
                    href:"courses/english/private",
                },
            ]
        },{
            title:"فرانسوی",
            children:[
                {
                    title:"Speaking",
                    href:"courses/french/speaking",
                },{
                    title:"Writing",
                    href:"courses/french/writing",
                },{
                    title:"Listening",
                    href:"courses/french/listening",
                },{
                    title:"کلاس های جامع",
                    href:"courses/french/all-in-one",
                },{
                    title:"کلاس های خصوصی",
                    href:"courses/french/private",
                },
            ]
        },{
            title:"ترکی",
            children:[
                {
                    title:"Speaking",
                    href:"courses/turkish/speaking",
                },{
                    title:"Writing",
                    href:"courses/turkish/writing",
                },{
                    title:"Listening",
                    href:"courses/turkish/listening",
                },{
                    title:"کلاس های جامع",
                    href:"courses/turkish/all-in-one",
                },{
                    title:"کلاس های خصوصی",
                    href:"courses/turkish/private",
                },
            ]
        },{
            title:"آلمانی",
            children:[
                {
                    title:"Speaking",
                    href:"courses/german/speaking",
                },{
                    title:"Writing",
                    href:"courses/german/writing",
                },{
                    title:"Listening",
                    href:"courses/german/listening",
                },{
                    title:"کلاس های جامع",
                    href:"courses/german/all-in-one",
                },{
                    title:"کلاس های خصوصی",
                    href:"courses/german/private",
                },
            ]
        },
        ]
    }, {
        title:"ترجمه",
        type: true,
        children:[{
            title:'ترجمه اسناد',
            href:'/translation/documents',
        },{
            title:'ترجمه مدارک',
            href:'/translation/certificates',
        },{
            title:'ترجمه مقالات',
            href:'/translation/articles',
        },{
            title:'ترجمه های اختصاصی دیگر',
            href:'translation/request'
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
    }*/,{
        title:"وبلاگ",
        type: false,
        href:"/blog",
    }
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
        href:'/courses/english',
    },{
        title:"ترکی",
        features:[
            "آموزش کامل قواعد و اصول",
            "مکالمه با لحجه ترکی استانبولی",
            "آنلاین یا حضوری، به انتخاب خود",
            "به صرفه و ارزان، در عین کیفیت و کارایی"
        ],
        href:'/courses/turkish',
    },{
        title:"فرانسوی",
        features:[
            "آموزش کامل گرامر و قواعد",
            "مکالمه با لحجه های کانادایی یا فرانسه",
            "آنلاین یا حضوری، به انتخاب خود",
            "به صرفه و ارزان، در عین کیفیت و کارایی"
        ],
        href:'/courses/french',
    },{
        title:"آلمانی",
        features:[
            "آموزش کامل قواعد و اصول",
            "مکالمه، خصوصی یا عمومی به انتخاب خود",
            "آنلاین یا حضوری، به انتخاب خود",
            "به صرفه و ارزان، در عین کیفیت و کارایی"
        ],
        href:'/courses/german',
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
        href:'/translation/english',
        },			{
        title:"فرانسوی",
        features:[
            "ترجمه با کیفیت و معتبر",
            "ترجمه انواع اسناد",
            "ترجمه انواع مقالات و نامه ها و مدارک تحصیلی",
            "با کمک مترجمین خبره و توانمند",
        ],
        href:'/translation/french',
        },			{
        title:"ترکی",
        features:[
            "ترجمه با کیفیت و معتبر",
            "ترجمه انواع اسناد",
            "ترجمه انواع مقالات و نامه ها و مدارک تحصیلی",
            "با کمک مترجمین خبره و توانمند",
        ],
        href:'/translation/turkish',
        },			{
        title:"آلمانی",
        features:[
            "ترجمه با کیفیت و معتبر",
            "ترجمه انواع اسناد",
            "ترجمه انواع مقالات و نامه ها و مدارک تحصیلی",
            "با کمک مترجمین خبره و توانمند",
        ],
        href:'/translation/german',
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
import imgA from '@/public/img/takhmin-taraz.png'
import imgB from '@/public/img/shabih-saz-jalaseh.png'
import imgC from '@/public/img/darsadgir.png'
import imgD from '@/public/img/mosaheh.png'
import { StaticImageData } from 'next/image';
export const homeImgListA: StaticImageData[] = [imgA,
    imgB,
    imgC,
    imgD,
]