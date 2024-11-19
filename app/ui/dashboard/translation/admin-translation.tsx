import { Suspense } from "react";
import Pagination from "./admin/pagination";
import Table from "./admin/table";
import Search from "./admin/search";
import {TranslationTableSkeleton} from '@/app/ui/skeletons'
const N_OVER_EVERY_PAGE = 4;

export default async function AdminTranslation({ searchParams }:{ searchParams?: Promise<{ [key: string]: string | string[] | undefined }> }) {
    // Wait for the async searchParams to resolve
    const resolvedSearchParams = await searchParams;
    return(<div className="flex flex-col gap-4 justify-center items-center lg:w-full h-full pt-10">
        <Suspense><Search/></Suspense>
        <Suspense fallback={<TranslationTableSkeleton/>}><Table params={resolvedSearchParams} N_OVER_EVERY_PAGE={N_OVER_EVERY_PAGE}/></Suspense>
        <Suspense><Pagination maxPages={312/N_OVER_EVERY_PAGE}/></Suspense>
        </div>)
}