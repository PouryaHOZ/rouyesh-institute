import Table from "@/app/ui/dashboard/users/table";
import Search from "@/app/ui/dashboard/users/search";
import Pagination from "@/app/ui/dashboard/users/pagination";
import { cookies } from "next/headers";
import { TranslationTableSkeleton } from "@/app/ui/skeletons";
import { Suspense } from "react";

const N_OVER_EVERY_PAGE=4

export default async function Translations({ searchParams }:{ searchParams?: Promise<{ [key: string]: string | string[] | undefined }> }) {
    try{
    const cookie = await cookies()
    const role = cookie.has('user')?JSON.parse(cookie.get('user')!.value).role:'';
    if (!role.includes("admin")) throw "شما دسترسی ندارید."
    return (<div className="flex flex-col gap-4">
        <Search/>
        <Suspense fallback={TranslationTableSkeleton()}><Table params={await searchParams} N_OVER_EVERY_PAGE={N_OVER_EVERY_PAGE}/></Suspense>
        <Pagination maxPages={312/N_OVER_EVERY_PAGE}/>
    </div>)
    } catch(error) {
        console.error(error)
    }
}