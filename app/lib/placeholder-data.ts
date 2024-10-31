import {DropdownList, BannerShowcaseItem} from '@/app/lib/definitions';

export const navBttnList: DropdownList = [
    {
        title:"دوره ها",
        type: true,
        children:[{
            title:"انگلیسی",
            children:[
                {
                    title:"Speaking",
                    href:"/english/speaking",
                },{
                    title:"Writing",
                    href:"/english/writing",
                },{
                    title:"Listening",
                    href:"/english/listening",
                },{
                    title:"کلاس های جامع",
                    href:"/english/all-in-one",
                },{
                    title:"کلاس های خصوصی",
                    href:"/english/private",
                },
            ]
        },{
            title:"فرانسوی",
            children:[
                {
                    title:"Speaking",
                    href:"/french/speaking",
                },{
                    title:"Writing",
                    href:"/french/writing",
                },{
                    title:"Listening",
                    href:"/french/listening",
                },{
                    title:"کلاس های جامع",
                    href:"/french/all-in-one",
                },{
                    title:"کلاس های خصوصی",
                    href:"/french/private",
                },
            ]
        },{
            title:"ترکی",
            children:[
                {
                    title:"Speaking",
                    href:"/turkey/speaking",
                },{
                    title:"Writing",
                    href:"/turkey/writing",
                },{
                    title:"Listening",
                    href:"/turkey/listening",
                },{
                    title:"کلاس های جامع",
                    href:"/turkey/all-in-one",
                },{
                    title:"کلاس های خصوصی",
                    href:"/turkey/private",
                },
            ]
        },{
            title:"آلمانی",
            children:[
                {
                    title:"Speaking",
                    href:"/germany/speaking",
                },{
                    title:"Writing",
                    href:"/germany/writing",
                },{
                    title:"Listening",
                    href:"/germany/listening",
                },{
                    title:"کلاس های جامع",
                    href:"/germany/all-in-one",
                },{
                    title:"کلاس های خصوصی",
                    href:"/germany/private",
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
    },{
        title:"ترکی",
        features:[
            "آموزش کامل قواعد و اصول",
            "مکالمه با لحجه ترکی استانبولی",
            "آنلاین یا حضوری، به انتخاب خود",
            "به صرفه و ارزان، در عین کیفیت و کارایی"
        ],
    },{
        title:"فرانسوی",
        features:[
            "آموزش کامل گرامر و قواعد",
            "مکالمه با لحجه های کانادایی یا فرانسه",
            "آنلاین یا حضوری، به انتخاب خود",
            "به صرفه و ارزان، در عین کیفیت و کارایی"
        ],
    },{
        title:"آلمانی",
        features:[
            "آموزش کامل قواعد و اصول",
            "مکالمه، خصوصی یا عمومی به انتخاب خود",
            "آنلاین یا حضوری، به انتخاب خود",
            "به صرفه و ارزان، در عین کیفیت و کارایی"
        ],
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
        },			{
        title:"فرانسوی",
        features:[
            "ترجمه با کیفیت و معتبر",
            "ترجمه انواع اسناد",
            "ترجمه انواع مقالات و نامه ها و مدارک تحصیلی",
            "با کمک مترجمین خبره و توانمند",
        ],
        },			{
        title:"ترکی",
        features:[
            "ترجمه با کیفیت و معتبر",
            "ترجمه انواع اسناد",
            "ترجمه انواع مقالات و نامه ها و مدارک تحصیلی",
            "با کمک مترجمین خبره و توانمند",
        ],
        },			{
        title:"آلمانی",
        features:[
            "ترجمه با کیفیت و معتبر",
            "ترجمه انواع اسناد",
            "ترجمه انواع مقالات و نامه ها و مدارک تحصیلی",
            "با کمک مترجمین خبره و توانمند",
        ],
        },
    ],
];