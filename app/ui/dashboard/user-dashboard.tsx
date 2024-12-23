import { GetDateAPI, getUserById } from "@/app/lib/actions";
import { AcademicCapIcon, CheckIcon, ClipboardDocumentListIcon } from "@heroicons/react/24/outline"
import { Suspense } from "react";
import { Requests } from "./translation/user/requests";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";
import { getServerSession } from "next-auth";
import supabase from "@/app/lib/supabaseClient";

async function GetSubscriptionList() {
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
    return SubscriptionList && SubscriptionList.length!==0 && SubscriptionList.map((e,i)=>{                 
                        if (e.is_online) return <a rel="noopener noreferrer" href={e.is_live?`https://meet.jit.si/${e.username_live}#userInfo.displayName="${userData.firstName} ${userData.lastName}"&config.language=fa&config.startWithAudioMuted=true&config.startWithVideoMuted=true&config.prejoinPageEnabled=false`:''} target="_blank" key={"facetoface-course-box-"+i} className={"h-fit font-bold gap-2 px-2 py-2 w-full rounded-2xl shadow-md border-4 " + (e.is_live?" border-sky-300":" border-gray-100")}>
                            {e.title} <span className="text-sm text-gray-500 mr-3">{!e.is_live?"لایو ندارید!":"به کلاس وارد شوید!"}</span><span className="text-gray-400 float-left">{e.details}</span>
                        </a>
    })
}

export default async function UserDashboard() {
    

const date = await GetDateAPI();
    const noClasses = [
        (<p key="OnlineClassesMessage" className="text-gray-500 flex gap-2"><CheckIcon className="text-emerald-400 size-8"/>شما اشتراک کلاس آنلاینی ندارید!</p>)]
    const noRequest = [
        <p key="TranslationRequestMessage" className="text-gray-500 flex gap-2"><CheckIcon className="text-emerald-400 size-8"/>شما درخواست ترجمه ای نداده اید!</p>
    ]
    const requests = await Requests()

    const classesOnline = await GetSubscriptionList()
    
    return (<div className="flex flex-col gap-20">
        <Suspense><h1 className="font-bold text-xl mr-auto float-left mt-5 ml-5 border-b-2 border-gray-400 shadow-sm pb-2">{date}</h1></Suspense>
        <div className="font-bold text-xl px-5 flex flex-col justify-center gap-16 h-fit w-full">
            <div>
            <h1 className="text-3xl border-b-4 border-cyan-300 shadow-sm flex gap-2"><AcademicCapIcon className="w-10 h-10"/>دوره ها</h1>
            <div className="mt-5 mr-2 gap-2 flex flex-col flex-wrap">{classesOnline || noClasses}</div></div>

            <div>
            <h1 className="text-3xl border-b-4 border-indigo-300 shadow-sm flex gap-2"><ClipboardDocumentListIcon className="size-10"/>درخواست ها</h1>
            <div className="mt-5 mr-2">{requests || noRequest}</div></div>
        </div>
        </div>)
        }