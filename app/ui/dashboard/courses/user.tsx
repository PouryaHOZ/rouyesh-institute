
import { AcademicCapIcon, ArrowDownOnSquareStackIcon, GlobeAltIcon, BuildingOfficeIcon } from "@heroicons/react/24/outline"
import Link from 'next/link'
export default function UserCourses() {
    const SubscriptionList = [{
        name:"آمادگی برای آیلتس",
        details:"آزمون زبان انگلیسی",
        progress:45.1,
        isOnline:1,
        href:'/dashboard/courses/english/ielts',
    },{
        name:"مکالمه خصوصی (حضوری)",
        details:"زبان انکلیسی",
        progress:25.2,
        isOnline:0,
    }]
    return (
        <div className="mx-5 mt-5 flex-col flex gap-10">
            <div className="flex flex-col gap-5">
                <h1 className="flex gap-2 text-3xl font-bold border-b-4 border-amber-300 w-fit"><ArrowDownOnSquareStackIcon className="size-10"/>اشتراک های فعال</h1>
                <div className="flex flex-wrap gap-5 mr-5">{SubscriptionList.map((e,i)=>{
                    return <div key={"subcription-box-"+i} className={"flex flex-col items-center gap-2 px-2 py-2 w-fit rounded-2xl shadow-md font-bold border-4 "+(e.isOnline?" bg-cyan-100 border-cyan-300":" bg-orange-100 border-orange-300")}>
                        <div className="flex gap-2 items-baseline"><h1 className="text-2xl">{e.name}</h1><p className="text-sm opacity-50">{e.isOnline?"آنلاین":"حضوری"}</p></div>
                        <h2 className="text-lg">{e.details}</h2>
                        <label className="flex items-center gap-2">پیشروی: <div className="w-36 h-4 bg-white rounded-2xl shadow-sm overflow-clip"><div style={{width:e.progress+"%"}} className="float-left relative bg-emerald-400 h-full"/></div></label>
                    </div>
                })}</div>
            </div>

            <div className="font-bold text-lg px-5 items-start flex flex-col justify-center gap-8 h-full">
                <h1 className="flex gap-2 text-3xl font-bold border-b-4 border-red-300 w-fit"><AcademicCapIcon className="size-10"/>دوره ها</h1>

                <div className="mr-5 w-full">
                    <h2 className="text-xl mb-5 flex gap-1 items-center"><BuildingOfficeIcon className="size-8"/>دوره های حضوری</h2>
                    <div className="mr-5 flex flex-col gap-2">{(SubscriptionList.map((e,i)=>{
                        if (!e.isOnline) return <div key={"facetoface-course-box-"+i} className="h-fit font-bold gap-2 px-2 py-2 w-full rounded-2xl shadow-md border-4 border-gray-100">
                            {e.name}<span className="text-gray-400 float-left">{e.details}</span>
                        </div>
                    }))}</div>
                </div>

                <div className="mr-5 w-full">
                    <h2 className="text-xl flex gap-1 items-center"><GlobeAltIcon className="size-8"/>دوره های آنلاین</h2>
                    <div className="mr-5 flex flex-col gap-2">{(SubscriptionList.map((e,i)=>{
                        if (e.isOnline) return <Link href={e.href?e.href:''} key={"facetoface-course-box-"+i} className="h-fit font-bold gap-2 px-2 py-2 w-full rounded-2xl shadow-md border-4 border-sky-100">
                            {e.name}<span className="text-gray-400 float-left">{e.details}</span>
                        </Link>
                    }))}</div>
                </div>
            </div>
        </div>
    )
}