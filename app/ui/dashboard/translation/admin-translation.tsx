import { Suspense } from "react";
import Pagination from "./admin/pagination";
import Table from "./admin/table";
import Search from "./admin/search";
import {TranslationTableSkeleton} from '@/app/ui/skeletons'
const N_OVER_EVERY_PAGE = 5;

export default async function AdminTranslation(/*{searchParams}:{searchParams?:Promise<{q?:string; p?:string}>}*/){
    //const {q,p} = await searchParams??{}
    
    return(<div className="flex flex-col justify-center gap-4 items-center h-fit relative top-1/2 -translate-y-1/2">
        <Suspense><Search/></Suspense>
        <Suspense fallback={<TranslationTableSkeleton/>}><Table N_OVER_EVERY_PAGE={N_OVER_EVERY_PAGE}/></Suspense>
        <Suspense><Pagination maxPages={312/N_OVER_EVERY_PAGE}/></Suspense>
        </div>)
}