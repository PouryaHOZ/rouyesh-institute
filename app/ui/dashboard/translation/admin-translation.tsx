import { Suspense } from "react";
import Pagination from "./admin/pagination";
import Table from "./admin/table";
import Search from "./admin/search";
import {TranslationTableSkeleton} from '@/app/ui/skeletons'

export default async function AdminTranslation({ searchParams }:{ searchParams?: Promise<{ [key: string]: string | string[] | undefined }> }) {
    // Wait for the async searchParams to resolve
    const resolvedSearchParams = await searchParams;
    return(<div className="flex flex-col gap-4 items-center lg:w-full pt-10">
        <Suspense><Search/></Suspense>
        <Suspense fallback={<TranslationTableSkeleton/>}><Table params={resolvedSearchParams} /></Suspense>
        <Suspense><Pagination maxPages={60}/></Suspense>
        </div>)
}