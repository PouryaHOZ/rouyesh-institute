
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions"
import { getUserById } from "@/app/lib/actions"
import { classLangs } from "@/app/lib/definitions"
import supabase from "@/app/lib/supabaseClient"
import { AcademicCapIcon, ArrowDownOnSquareStackIcon, GlobeAltIcon, BuildingOfficeIcon } from "@heroicons/react/24/outline"
import { getServerSession } from "next-auth"

export default async function UserCourses() {
    const session = await getServerSession(authOptions)
    const userId = session?session.user.id:null
    const userData = await getUserById(userId)
    const {data:CoursesArray, error:CoursesArrayError} = session?(await supabase.from('users').select('courses').eq('id', session.user.id).single()):{data:{courses:[]},error:'Session Not Found'};
    if (CoursesArrayError) throw CoursesArrayError

    const SubscriptionList = (await Promise.all(
        CoursesArray?.courses.map(async (id: string) => {
            try {
                const { data, error } = await supabase
                    .from('courses')
                    .select('*')
                    .eq('course_id', id)
                    .single();
                if (error) throw error;
    
                return { ...data }; // Add any additional properties if needed
            } catch (e) {
                console.error(e);
                return null; // Handle errors gracefully by returning null or a placeholder
            }
        })
    )).filter(item => item !== null);

    return (
        <div className="mx-5 flex-col flex gap-10 mt-20">
            <div className="flex flex-col gap-5">
                <h1 className="flex gap-2 text-3xl font-bold border-b-4 border-amber-300 w-fit"><ArrowDownOnSquareStackIcon className="size-10"/>اشتراک های فعال</h1>
                <div className="flex flex-wrap gap-5 mr-2 sm:mr-5">{SubscriptionList.map((e,i)=>{
                    return (<div className={"flex flex-col items-center gap-2 px-2 py-2 w-fit rounded-2xl shadow-md font-bold border-4 "+(e.is_online?" bg-cyan-100 border-cyan-300":" bg-orange-100 border-orange-300")}>
                    <div className="flex gap-2 items-baseline"><h1 className="text-2xl">{e.title}</h1><p className="text-sm opacity-50">{e.is_online?"آنلاین":"حضوری"}</p></div>
                    <h2 className="text-lg text-gray-700 font-bold">توضیحات: <span className="font-normal">{e.details}</span></h2>
                    <h2 className="text-lg text-gray-700 font-bold">زبان: <span className="font-normal">{classLangs[e.language]}</span></h2></div>)
                })}</div>
            </div>

            <div className="font-bold text-lg items-start flex flex-col gap-8 h-full">
                <h1 className="flex gap-2 text-3xl font-bold border-b-4 border-red-300 w-fit"><AcademicCapIcon className="size-10"/>دوره ها</h1>

                <div className="mr-2 sm:mr-5 w-full">
                    <h2 className="text-xl mb-5 flex gap-1 items-center"><BuildingOfficeIcon className="size-8"/>دوره های حضوری</h2>
                    <div className="mr-5 flex flex-col gap-2">{(SubscriptionList.map((e,i)=>{
                        if (!e.is_online) return <div key={"facetoface-course-box-"+i} className="h-fit font-bold gap-2 px-2 py-2 w-full rounded-2xl shadow-md border-4 border-gray-100">
                            {e.title}<span className="text-gray-400 float-left">{e.details}</span>
                        </div>
                    }))}</div>
                </div>

                <div className="mr-2 sm:mr-5 w-full">
                    <h2 className="text-xl flex gap-1 items-center"><GlobeAltIcon className="size-8"/>دوره های آنلاین</h2>
                    <div className="mr-5 flex flex-col gap-2">{(SubscriptionList.map((e,i)=>{
                        if (e.is_online) return <a rel="noopener noreferrer" href={e.is_live?`https://meet.jit.si/${e.username_live}#userInfo.displayName="${userData.firstName} ${userData.lastName}"&config.language=fa&config.startWithAudioMuted=true&config.startWithVideoMuted=true&config.prejoinPageEnabled=false`:''} target="_blank" key={"facetoface-course-box-"+i} className={"h-fit font-bold gap-2 px-2 py-2 w-full rounded-2xl shadow-md border-4 " + (e.is_live?" border-sky-300":" border-gray-100")}>
                            {e.title} <span className="text-sm text-gray-500 mr-3">{!e.is_live?"لایو ندارید!":"به کلاس وارد شوید!"}</span><span className="text-gray-400 float-left">{e.details}</span>
                        </a>
                    }))}</div>
                </div>
            </div>
        </div>
    )
}