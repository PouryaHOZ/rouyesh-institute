import Sidenav from '@/app/ui/dashboard/sidenav'

export default function Layout({children} : {children: React.ReactNode}) {
    return(<div className="flex w-screen h-screen">
        <Sidenav/>
        <div className="w-full">
        {children}
        </div>
    </div>)
}