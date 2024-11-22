import Sidenav from '@/app/ui/dashboard/sidenav'
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

export default async function Layout({children} : {children: React.ReactNode}) {
    const checkInfo = async() => {
        const cookie = await cookies();
        if (cookie.has('user')) {
            const user = cookie.get('user')
            if (user && user.value) {
                const {firstName} = JSON.parse(user.value)
                if (!firstName)
                    redirect('/auth/login/completion')
            } else redirect('/auth/login')
        } else redirect('/auth/login')
    }
    await checkInfo()

    return(<div className="flex h-screen overflow-x-scroll">
        <Sidenav/>
        <div className="overflow-x-scroll w-full">
        <Suspense>{children}</Suspense>
        </div>
    </div>)
}