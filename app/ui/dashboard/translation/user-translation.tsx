import { authOptions } from '@/app/api/auth/[...nextauth]/authOptions';
import TranslationReqForm from '@/app/ui/dashboard/translation/user/form'
import { getServerSession } from 'next-auth';
import { Requests } from './user/requests';
import { Suspense } from 'react';
export default async function UserTranslation() {
    const session = await getServerSession(authOptions);
    const userId = session? session.user? session.user.id:null:null
    const translationRequests = [
        {
            title:'ترجمه مدرک دپیلم تجربی',
            status:1,
        },{
            title:'ترجمه ریز نمرات تجربی',
            status:2,
        },{
            title:'ترجمه کارت پایان خدمت',
            status:0,
        }
    ]
    const statusNumbertoString = (status: number)=>{
        switch(status){
            case 0:
                return 'غیر قابل انجام';
            case 1:
                return 'در صف ترجمه';
            case 2:
                return 'ترجمه شده و قابل دریافت'
            default:
                return 'شرایط نامشخص';
        }
    }
    const statusNumbertoClass = (status:number)=>{
        switch(status){
            case 0:
                return ' bg-red-50 border-red-200 ';
            case 1:
                return ' bg-amber-50 border-amber-200 ';
            case 2:
                return ' bg-emerald-50 border-emerald-200 ';
        }
    }
    return (
        <div className="font-bold gap-10 p-5 flex flex-col mt-16">
            <div className="flex flex-col gap-5">
                <h1 className="text-3xl border-b-4 pb-2 border-b-lime-300 w-fit">درخواست ها</h1>
                <Suspense><Requests/></Suspense>
            </div>
            <div className="flex flex-col gap-5">
                <h1 className="text-3xl border-b-4 pb-2 border-b-indigo-300 w-fit">ثبت درخواست ترجمه</h1>
                <TranslationReqForm userId={userId}/>
            </div>
        </div>
    )
}