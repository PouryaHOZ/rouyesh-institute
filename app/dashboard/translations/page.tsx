import AdminTranslation from "@/app/ui/dashboard/translation/admin-translation";
import UserTranslation from "@/app/ui/dashboard/translation/user-translation";
import { cookies } from "next/headers";

export default async function Translations({ searchParams }:{ searchParams?: Promise<{ [key: string]: string | string[] | undefined }> }) {
    const cookie = await cookies()
    const role = cookie.has('user')?JSON.parse(cookie.get('user')!.value).role:'';
    return (<>{
         role.includes("admin")?(<AdminTranslation searchParams={searchParams}/>):(<UserTranslation/>)
    }</>)
}