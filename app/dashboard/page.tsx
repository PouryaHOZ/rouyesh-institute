
import { AcademicCapIcon, CheckIcon, ClipboardDocumentListIcon } from "@heroicons/react/24/outline"
import {GetDateAPI} from '@/app/lib/actions'
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Dashboard() {
    const checkInfo = async()=>{
        const cookie = await cookies();
        if (cookie.has('user')) {
            const user = cookie.get('user')
            if (user){
                const firstName = JSON.parse(user.value).firstName
                console.log(firstName)
            if (!firstName)
                redirect('/auth/login/completion')
                } else redirect('/auth/login')
            }
        else redirect('/auth/login')
    }
    await checkInfo()
    
    const date = GetDateAPI();
    const classesStatus = [
        (<p key="OnlineClassesMessage" className="text-gray-500 flex gap-2"><CheckIcon className="text-emerald-400 size-8"/>شما امروز کلاس آنلاین ندارید!</p>),
        (<p key="FaceToFaceClassesMessage" className="text-gray-500 flex gap-2"><CheckIcon className="text-emerald-400 size-8"/>شما امروز کلاس حضوری ندارید!</p>)]
    const requestsStatus = [
        <p key="TranslationRequestMessage" className="text-gray-500 flex gap-2"><CheckIcon className="text-emerald-400 size-8"/>درخواست ترجمه ای نداده اید!</p>
    ]
    return (<>
        <h1 className="font-bold text-xl float-left mt-5 ml-5 border-b-2 border-gray-400 shadow-sm pb-2">{date}</h1>
        <div className="font-bold text-xl px-5 items-start flex flex-col justify-center gap-16 h-full">
            <div>
            <h1 className="text-3xl border-b-4 border-cyan-300 shadow-sm flex gap-2"><AcademicCapIcon className="w-10 h-10"/>دوره ها</h1>
            <div className="mt-5 mr-2">{classesStatus}</div></div>

            <div>
            <h1 className="text-3xl border-b-4 border-indigo-300 shadow-sm flex gap-2"><ClipboardDocumentListIcon className="size-10"/>درخواست ها</h1>
            <div className="mt-5 mr-2">{requestsStatus}</div></div>
        </div>
        </>)
}