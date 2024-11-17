import { authOptions } from '@/app/api/auth/[...nextauth]/authOptions';
import TranslationReqForm from '@/app/ui/dashboard/translation/user/form'
import { getServerSession } from 'next-auth';
import { Requests } from './user/requests';
import { Suspense } from 'react';
export default async function UserTranslation() {
    const session = await getServerSession(authOptions);
    const userId = session? session.user? session.user.id:null:null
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